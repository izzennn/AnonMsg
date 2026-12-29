export function unreadCount(messages) {
  const unread = messages.filter((message) => message.read === false);
  return unread.length;
}

export function messagesFor(messages, name) {
  const mFor = messages.filter((message) => message.to === name);
  return mFor;
}

export function hideSender(messages) {
  const newM = messages.map((message) => ({
    id: message.id,
    text: message.text,
    read: message.read,
  }));
  return newM;
}

export function inboxFor(messages, name) {
  return hideSender(messagesFor(messages, name));
}

export function markAsRead(messages, check) {
  for (const message of messages) {
    if (check(message)) {
      message.read = true;
    }
  }
}
