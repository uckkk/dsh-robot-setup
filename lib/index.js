import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "扫地机器人";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "robot_setup",
    description: "扫地机器人：按参数返回家庭清洁电器方案。",
    parameters: {"type":{"type":"string","description":"类型（扫拖一体/纯扫地/带自动集尘/带自动洗拖布），默认扫拖一体"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "扫拖一体";
  const rows = {
    "扫拖一体": { setup: ["清理地面杂物", "装水箱/抹布", "建图（首扫）", "划区/虚拟墙"], tip: "建图后规划更高效" },
    "纯扫地": { setup: ["清空地面", "首扫建图", "定时清扫"], tip: "纯扫地适合全地毯家" },
    "带自动集尘": { setup: ["装集尘袋", "定期换袋"], tip: "自动集尘2-3月换袋" },
    "带自动洗拖布": { setup: ["装清水箱", "定期倒污水", "清洁基站"], tip: "基站定期清洗防臭" },
  };
  const r = rows[type] || rows["扫拖一体"];
  return { output: { type, setup: r.setup, tip: r.tip, note: "扫地机器人：地面越净效果越好（清线/收地毯边）、建图后设禁区、定期清理滚刷和传感器。" } };
})(args),
  }));
}

export { apply, inject, name };
