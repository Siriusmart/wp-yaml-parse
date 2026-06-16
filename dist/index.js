import Processor from "webpan/dist/types/processor.js";
import yaml from "yaml";
export default class CopyProcessor extends Processor {
    async build(content) {
        if (content === "dir")
            return {};
        return {
            result: yaml.parse(content.toString())
        };
    }
}
//# sourceMappingURL=index.js.map