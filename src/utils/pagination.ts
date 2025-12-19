export const paginateResponse = <T>(total: number,
  data: T[],
  limit: number,
  page: number,
  message: string) => {

  const safePage = Math.max(1, Number(page));
  const safeLimit = Math.max(1, Number(limit));

  const totalPages = Math.ceil(total / safeLimit) || 1;

  return {
    success: true,
    message,
    data,
    pagination: {
      total,
      page: safePage,
      limit: safeLimit,
      totalPages,
      hasPrevPage: safePage > 1,
      hasNextPage: safePage < totalPages,
    },
  };
};
