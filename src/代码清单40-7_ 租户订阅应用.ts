async function onSubscribe(values: Record<string, unknown>) {
  try {
    await subscribeMut.mutateAsync({
      tenantId: tenantId.value,
      data: {
        clientId: String(values.clientId ?? "").trim(),
        expireTime: values.expireTime ? String(values.expireTime) : undefined,
      } as SubscribeTenantApplicationRequest,
    });
    subscribeOpen.value = false;
    list.refetch();
    toast.success("应用已订阅");
  } catch (err) {
    toast.error(`订阅失败：${toApiError(err).message}`);
  }
}