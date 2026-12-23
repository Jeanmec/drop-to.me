export const countUnreadMessages = (count: number): string =>
  count === 1 ? "1 unread message" : `${count} unread messages`;
