// Public demonstration: this module deliberately has no network transport.
export class ServiceError extends Error {
 constructor(code, message) { super(message || '公开演示版仅支持本地功能，AI 与在线检索未开放。'); this.code=code; }
}
export const searchProvider = () => null;
export const supportsContext = () => false;
export const askQuery = () => { throw new ServiceError('DEMO_OFFLINE'); };
export const tutorialQuery = () => { throw new ServiceError('SEARCH_NOT_CONFIGURED','公开演示版暂无联网检索。可体验已收录的五个三维动作，或手动查找。'); };
export async function request(name, body, signal) {
 signal?.throwIfAborted();
 if(name==='status')return {ai:false,search:false,chatContext:false,demo:true};
 throw new ServiceError('DEMO_OFFLINE');
}
