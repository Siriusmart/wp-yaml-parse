import Processor from "webpan/dist/types/processor.js"
import { ProcessorOutputRaw } from "webpan/dist/types/processorStates.js"
import yaml from "yaml"

export default class CopyProcessor extends Processor {
    async build(content: Buffer | "dir"): Promise<ProcessorOutputRaw> {
        if (content === "dir") return {}
        return {
            result: yaml.parse(content.toString())
        }
    }
}
