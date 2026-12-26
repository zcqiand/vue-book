async function toggle(stdCode: string): Promise<void> {
  busyCode.value = stdCode;
  try {
    if (linked.value.has(stdCode)) {
      await inspectionDictionaryUnlinkStandardParameter({
        inspectionStandardCode: stdCode,
        inspectionParameterCode: props.parameterCode,
      });
      const next = new Set(linked.value);
      next.delete(stdCode);
      linked.value = next;
    } else {
      await inspectionDictionaryLinkStandardParameter({
        inspectionStandardCode: stdCode,
        inspectionParameterCode: props.parameterCode,
      });
      linked.value = new Set(linked.value).add(stdCode);
    }
    emit("changed");
  } finally {
    busyCode.value = null;
  }
}