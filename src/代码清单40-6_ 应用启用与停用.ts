async function toggleStatus(a: OAuthClient) {
  try {
    await statusMut.mutateAsync({
      clientId: a.clientId,
      data: { status: a.status === 1 ? 0 : 1 },
    });
    list.refetch();
    toast.success("状态已切换");
  } catch (err) {
    toast.error(`状态切换失败：${toApiError(err).message}`);
  }
}