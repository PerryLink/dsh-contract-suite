export const CONTRACT_SUITE_ENVELOPE_V2 = {
  schema: 'DomainEnvelope/v1',
  offlineOnly: true,
  disclaimer: '本套件仅输出结构化条款差异提示，不构成执业律师法律意见。',
};

/**
 * @param {{ plugin?: string, inputSchema?: unknown }[] | undefined} steps
 */
export function validateContractSuitePipeline(steps) {
  const missing = (steps || []).filter((s) => !s.plugin || !s.inputSchema).map((s) => s.plugin || '<unnamed>');
  return { valid: missing.length === 0, missing, envelope: CONTRACT_SUITE_ENVELOPE_V2 };
}
