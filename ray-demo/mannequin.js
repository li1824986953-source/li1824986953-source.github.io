import * as T from './assets/rig/three.module.min.js';
import { GLTFLoader } from './assets/rig/GLTFLoader.js';

const V = T.Vector3;
const position = bone => bone.getWorldPosition(new V());

// PoseLandmarker world coordinates have a moving hip origin. Use directions,
// not absolute positions, and anchor the demonstration to the ankle.
export function hipPose(frame, side) {
  const data = [11,23,25,27].map(i => frame.points[i + side]?.world);
  if (data.some(p => !p || p.length !== 3 || !p.every(Number.isFinite))) return null;
  const [shoulder, hip, knee, ankle] = data.map(p => new V(...p));
  const up = shoulder.sub(hip), thigh = knee.clone().sub(hip), shin = ankle.sub(knee);
  if ([up, thigh, shin].some(v => v.length() < .08 || v.length() > 1)) return null;
  return directions(up, thigh, shin);
}

function directions(up, thigh, shin) {
  up.normalize();
  thigh.normalize();
  shin.normalize();
  const across = new V().crossVectors(thigh, shin);
  if (across.length() < .15) return null;
  const front = new V().crossVectors(across.normalize(), up);
  if (front.length() < .25) return null;
  front.normalize();
  across.crossVectors(up, front);
  return { up, thigh, shin, across, front };
}

export function examplePose(phase) {
  const rise = .135 * (1 + Math.cos(Math.PI * phase));
  return directions(new V(0,rise,-.5), new V(0,rise,Math.sqrt(.42 ** 2 - rise ** 2)), new V(0,-1,0));
}

export async function loadRig(bytes) {
  const loader = new GLTFLoader();
  loader.register(parser => ({
    name:'RayWhite',
    beforeRoot() { parser.json.materials = parser.json.materials.map(() => ({})); }
  }));
  const { scene } = await loader.parseAsync(bytes, '');
  const white = new T.MeshStandardMaterial({ color:0xf6f6f4, roughness:.78 });
  const rest = new Map();
  scene.traverse(node => {
    if (node.isBone) rest.set(node, node.quaternion.clone());
    if (node.isMesh) {
      node.material.dispose();
      node.material = white;
      node.frustumCulled = false;
    }
  });
  const bone = name => scene.getObjectByName(name);
  const pelvis = bone('pelvis');
  function aim(from, to, vector) {
    const joint = bone(from);
    const current = position(bone(to)).sub(position(joint)).normalize();
    const parent = joint.parent.getWorldQuaternion(new T.Quaternion());
    const rotation = new T.Quaternion().setFromUnitVectors(current, vector.normalize());
    joint.quaternion.premultiply(parent.clone().invert().multiply(rotation).multiply(parent));
  }
  function apply({ up, thigh, shin, across, front }) {
    scene.position.set(0,0,0);
    for (const [joint, rotation] of rest) joint.quaternion.copy(rotation);
    const basis = new T.Matrix4().makeBasis(across, up, front);
    const parent = pelvis.parent.getWorldQuaternion(new T.Quaternion());
    pelvis.quaternion.premultiply(parent.clone().invert().multiply(new T.Quaternion().setFromRotationMatrix(basis)).multiply(parent));
    for (const [side, sign] of [['l',1],['r',-1]]) {
      aim(`thigh_${side}`, `calf_${side}`, thigh.clone());
      aim(`calf_${side}`, `foot_${side}`, shin.clone());
      aim(`foot_${side}`, `ball_${side}`, new V().crossVectors(across, shin).negate().addScaledVector(shin,.52));
      aim(`upperarm_${side}`, `lowerarm_${side}`, up.clone().negate().addScaledVector(front,.2).addScaledVector(across,.23*sign));
      aim(`lowerarm_${side}`, `hand_${side}`, up.clone().negate().addScaledVector(front,.35));
    }
    const feet = position(bone('foot_l')).lerp(position(bone('foot_r')),.5);
    scene.position.copy(feet).negate();
    return position(pelvis);
  }
  return { scene, apply };
}

export function renderer(canvas, rig, first, demo) {
  const gl = new T.WebGLRenderer({ canvas, antialias:true });
  gl.setSize(800,800,false);
  const scene = new T.Scene();
  scene.background = new T.Color(0xdcdedc);
  const sun = new T.DirectionalLight(0xffffff,2.2);
  sun.position.set(2,4,2);
  scene.add(rig.scene, sun, new T.HemisphereLight(0xffffff,0x66676b,1.75));
  const camera = new T.OrthographicCamera(-1.04,1.04,1.04,-1.04,.05,15);
  const center = first.shin.clone().multiplyScalar(-.48).addScaledVector(first.thigh,-.50);
  const bar = new T.Group();
  if (demo) {
    const dark = new T.MeshStandardMaterial({ color:0x444545 });
    const bench = new T.Mesh(new T.BoxGeometry(.88,.43,.36), dark);
    bench.position.set(0,.1,-.94);
    scene.add(bench,bar);
    for (const x of [0,-.54,.54]) {
      const radius = x ? .2 : .025;
      const part = new T.Mesh(new T.CylinderGeometry(radius,radius,x ? .08 : 1.36,40), dark);
      part.rotation.z = Math.PI / 2;
      part.position.x = x;
      bar.add(part);
    }
  }
  let path;
  function draw(pose, yaw, pitch, history, index) {
    if (history && !path) {
      const geometry = new T.BufferGeometry().setFromPoints(history.map(p => rig.apply(p)));
      path = new T.Line(geometry, new T.LineBasicMaterial({ color:0xb44610, depthTest:false }));
      path.renderOrder = 1;
      scene.add(path);
    }
    if (path) {
      path.visible = Boolean(history);
      path.geometry.setDrawRange(0,index+1);
    }
    const hip = rig.apply(pose);
    bar.position.copy(hip).addScaledVector(pose.front,.15);
    const vertical = first.shin.clone().negate();
    const depth = new V().crossVectors(first.across, vertical).normalize();
    const right = new V().crossVectors(vertical, depth).normalize();
    camera.up.copy(vertical);
    camera.position.copy(center).addScaledVector(right, 3*Math.cos(yaw))
      .addScaledVector(depth, 3*Math.sin(yaw)).addScaledVector(vertical, 3*Math.tan(pitch));
    camera.lookAt(center);
    gl.render(scene,camera);
  }
  function dispose() {
    scene.traverse(o => {
      if (o.isMesh || o.isLine) {
        o.geometry.dispose();
        o.material.dispose();
        o.skeleton?.dispose();
      }
    });
    gl.dispose();
  }
  return { draw, dispose };
}
