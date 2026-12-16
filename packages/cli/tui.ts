import type{ AgentEvent } from "../utils/type.ts"

//Agent interface
const sleep = (ms:number,signal?:AbortSignal)=>{
    new Promise<void>((resolve,reject)=>{
        const t = setTimeout(resolve,ms)
        signal?.addEventListener(
            "abort",()=>{
                clearTimeout(t)
                reject(new DOMException("Aborted","AbortError"))
            },
            {once:true}
        )
    })
}
async function* streamText(text:string,signal:AbortSignal):AsyncGenerator<AgentEvent>{
    for (const chunk of text.split(/(\s+)/)) {
        yield {type:"text",delta:chunk}
        await sleep(15,signal)
    }
}
