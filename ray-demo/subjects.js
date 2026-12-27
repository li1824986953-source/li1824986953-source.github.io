import { trackMotion } from './movement.js';

const core = [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28];

export function candidate(landmarks, world, region) {
  const points = landmarks.map(({ x, y, visibility }, id) => {
    if (id < 11 || !(visibility >= .55 && x >= 0 && x <= 1 && y >= 0 && y <= 1)) return null;
    const p = world?.[id];
    return { x:region.x + x * region.width, y:region.y + y * region.height, visibility,
      world:p && [p.x,p.y,p.z].every(Number.isFinite) ? [p.x,-p.y,-p.z] : null };
  });
  const body = core.map(i => points[i]).filter(Boolean);
  if (!body.length) return null;
  const center = [11,12,23,24].map(i => points[i]).filter(Boolean);
  const anchors = center.length ? center : body;
  const mean = key => anchors.reduce((sum, p) => sum + p[key], 0) / anchors.length;
  const span = key => Math.max(...body.map(p => p[key])) - Math.min(...body.map(p => p[key]));
  return { points, x:mean('x'), y:mean('y'), size:Math.hypot(span('x'), span('y')) };
}

// Detection order is unstable. Link only unambiguous mutual neighbours in adjacent frames.
function nearest(person, choices) {
  const scores = [];
  for (const other of choices) {
    const scale = Math.min(person.size, other.size);
    if (scale < 8 || scale < .55 * Math.max(person.size, other.size)) continue;
    const ids = core.filter(id => person.points[id] && other.points[id]);
    if (ids.length < 3 || !ids.some(id => [11,12,23,24].includes(id))) continue;
    const distance = ids.reduce((sum, id) => {
      const a = person.points[id], b = other.points[id];
      return sum + Math.hypot(a.x - b.x, a.y - b.y);
    }, 0) / ids.length / scale;
    scores.push({ other, distance });
  }
  scores.sort((a,b) => a.distance - b.distance);
  if (!scores.length || scores[0].distance > .2 ||
      (scores[1] && scores[1].distance - scores[0].distance < .06)) return null;
  return scores[0].other;
}

export function isHipThrust(clip) {
  return /臀推|hip\s*thrust/i.test(clip.ai?.action || clip.action || '');
}

function preference(clip, wanted) {
  if (wanted) return wanted;
  return isHipThrust(clip) ? { joint:2 } : undefined;
}

export function selectSubject(clip, id, wanted) {
  const frames = clip.frames.map(({ t, people }) => ({
    t, people, points:people.find(p => p.id === id)?.points ?? []
  }));
  return { ...clip, frames, subject:id, confirmed:true, track:trackMotion(frames, preference(clip, wanted)) };
}

export function followSubjects(clip, wanted) {
  const runs = [];
  let previous = [];
  for (const frame of clip.frames) {
    for (const person of frame.people) {
      const match = nearest(person, previous);
      if (match && nearest(match, frame.people) === person) person.id = match.id;
      else person.id = runs.push([]) - 1;
      runs[person.id].push({ t:frame.t, points:person.points });
    }
    previous = frame.people;
  }
  if (!runs.length) throw new Error('没有识别到清晰人体。请换一段肩、髋、膝入镜的示范，或查看独立臀推示意。');
  const scores = runs.map(frames => {
    const track = trackMotion(frames, preference(clip, wanted));
    return track.score * Math.sqrt(frames.length) + (track.marks[0] !== null ? 10000 : 0);
  });
  const best = scores.indexOf(Math.max(...scores));
  const result = selectSubject(clip, best, wanted);
  result.choose = clip.crowded || runs.length > 1;
  result.confirmed = !clip.crowded;
  const both = clip.frames.findIndex(f => f.people.length > 1 && f.people.some(p => p.id === best));
  result.first = both >= 0 ? both : clip.frames.findIndex(f => f.people.some(p => p.id === best));
  return result;
}
