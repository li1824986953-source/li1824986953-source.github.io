export const phases = ['起始', '转折', '回程'];
export const joints = [
  { name:'膝', ids:[23, 25, 27], area:'髋、膝和脚踝' },
  { name:'肘', ids:[11, 13, 15], area:'肩、肘和手腕' },
  { name:'髋', ids:[11, 23, 25], area:'肩、髋和膝' },
  { name:'肩', ids:[23, 11, 13], area:'髋、肩和手肘' }
];
export const jointName = track => `${track.side ? '右' : '左'}${joints[track.joint].name}`;

// Pixel-space angle from the existing knee-angle tool, applied to a visible triplet only.
export function angle(points, joint, side) {
  const [a, b, c] = joints[joint].ids.map(i => points[i + side]);
  if (!a || !b || !c) return null;
  const ax = a.x - b.x, ay = a.y - b.y, bx = c.x - b.x, by = c.y - b.y;
  if (Math.hypot(ax, ay) < 2 || Math.hypot(bx, by) < 2) return null;
  return Math.atan2(Math.abs(ax * by - ay * bx), ax * bx + ay * by) * 180 / Math.PI;
}

// A phase proposal is one observed excursion and return, not three equal time slices.
function cycle(angles) {
  const smooth = angles.map((a, i) => a == null || angles[i - 1] == null || angles[i + 1] == null ? a :
    [angles[i - 1], a, angles[i + 1]].sort((x, y) => x - y)[1]);
  let best = null;
  for (const sign of [-1, 1]) {
    let start = null, turn = null;
    const delta = (i, j) => sign * (smooth[i] - smooth[j]);
    for (let i = 0; i < smooth.length; i++) {
      if (smooth[i] === null) { start = turn = null; continue; }
      if (start === null) { start = turn = i; continue; }
      if (delta(i, turn) >= 0) turn = i;
      const excursion = delta(turn, start);
      if (excursion >= 24 && turn - start >= 2 && i - turn >= 2 && i - start >= 6 &&
          delta(turn, i) >= .78 * excursion) {
        let end = i;
        while (end + 1 < smooth.length && smooth[end + 1] !== null && delta(end, end + 1) >= -1 && end - i < 12) end++;
        const score = Math.min(excursion, delta(turn, end));
        if (!best || score > best.score * 1.1) best = { marks:[start, turn, end], score };
        start = turn = end;
        i = end;
      } else if (delta(i, start) <= 0) start = turn = i;
    }
  }
  return best;
}

export function trackMotion(frames, wanted) {
  let best;
  for (const [joint, definition] of joints.entries()) {
    for (const side of [0, 1]) {
      if (wanted && (wanted.joint !== joint || (wanted.side != null && wanted.side !== side))) continue;
      const angles = frames.map(f => angle(f.points, joint, side));
      const found = cycle(angles);
      const confidence = frames.reduce((sum, f, i) => sum + (angles[i] === null ? 0 :
        Math.min(...definition.ids.map(id => f.points[id + side].visibility))), 0) / frames.length;
      const score = confidence * (found ? 2 + found.score : 1);
      if (!best || score > best.score) best = {
        joint, side, angles, marks:found?.marks ?? [null, null, null], score,
        visible:angles.filter(a => a !== null).length
      };
    }
  }
  return best;
}

export function trackIssue(clip) {
  const { marks, angles, joint, visible } = clip.track;
  const [start, turn, end] = marks;
  if (!visible) return `这一侧的${joints[joint].area}没有同时入镜。请换侧或补拍。`;
  if (!marks.every(Number.isInteger)) return '没有找到完整往返。拖动进度条标出起始、转折和回程结束，或换一段完整示范。';
  if (turn - start < 2 || end - turn < 2) return '按先后顺序标出三个时刻，每段至少间隔 0.2 秒。';
  for (let i = start; i <= end; i++) {
    if (!Number.isFinite(angles[i]) || (i > start && clip.frames[i].t - clip.frames[i - 1].t > .16)) {
      return `${joints[joint].area}在这段中有遮挡或出画。换一次完整动作，或退后一点补拍。`;
    }
  }
  const first = angles[turn] - angles[start], second = angles[turn] - angles[end];
  if (first * second <= 0 || Math.min(Math.abs(first), Math.abs(second)) < 15) {
    return '没有观察到清楚的转折与返回。请核对关节和三个时刻，或重新选片。';
  }
  return '';
}

export function compareIssue(ref, own, same) {
  if (!same) return '动作、变式或机位未确认一致。请换成同一动作、同一变式和相近角度的片段。';
  if (ref.track.joint !== own.track.joint || ref.track.side !== own.track.side) return '请选择相同一侧的同一关节。';
  const issue = trackIssue(ref) || trackIssue(own);
  if (issue) return issue;
  const direction = ({ track:t }) => Math.sign(t.angles[t.marks[1]] - t.angles[t.marks[0]]);
  if (direction(ref) !== direction(own)) return '两段关节运动的先后方向不同。请重新标记同一阶段，或换片。';
  return '';
}

export function phaseFrame(marks, phase) {
  const part = phase <= 1 ? 0 : 1;
  return marks[part] + Math.floor((marks[part + 1] - marks[part]) * (phase - part) + 1e-8);
}

// One tick is one observed sample on the denser side of this particular half-cycle.
export function shiftPhase(marks, phase, ticks) {
  const [out, back] = [0, 1].map(i => Math.max(...marks.map(m => m[i + 1] - m[i])));
  const from = phase <= 1 ? phase * out : out + (phase - 1) * back;
  const target = Math.max(0, Math.min(out + back, from + ticks));
  if (Math.abs(ticks) === 1 && (from - out) * (target - out) < 0) return 1;
  return target <= out ? target / out : 1 + (target - out) / back;
}

export function difference(ref, own, phase) {
  const observed = [ref, own].map(clip => clip.track.angles[phaseFrame(clip.track.marks, phase)]);
  return observed.every(Number.isFinite) ? observed[1] - observed[0] : null;
}

export function trace(frames, index, id, first) {
  const points = [];
  for (let i = index; i >= first; i--) {
    const point = frames[i].points[id];
    if (!point || (i !== index && frames[i + 1].t - frames[i].t > .16)) break;
    points.push(point);
  }
  return points.reverse();
}
