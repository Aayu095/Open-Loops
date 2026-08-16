// Utility functions for loop management

export function getDaysSince(dateString: string): number {
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function getLoopAgeColor(createdAt: string): {
  bg: string;
  border: string;
  text: string;
  label: string;
} {
  const days = getDaysSince(createdAt);

  if (days < 4) {
    return {
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-700",
      label: "Fresh",
    };
  } else if (days < 8) {
    return {
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      text: "text-yellow-700",
      label: "Aging",
    };
  } else {
    return {
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-700",
      label: "Stale",
    };
  }
}

export function getLoopAgeBadge(createdAt: string): {
  emoji: string;
  text: string;
  color: string;
} {
  const days = getDaysSince(createdAt);

  if (days === 0) {
    return {
      emoji: "✨",
      text: "New today",
      color: "text-green-600",
    };
  } else if (days === 1) {
    return {
      emoji: "🌱",
      text: "1 day old",
      color: "text-green-600",
    };
  } else if (days < 4) {
    return {
      emoji: "🌿",
      text: `${days} days old`,
      color: "text-green-600",
    };
  } else if (days < 8) {
    return {
      emoji: "⚠️",
      text: `${days} days old`,
      color: "text-yellow-600",
    };
  } else if (days < 14) {
    return {
      emoji: "🔴",
      text: `${days} days old`,
      color: "text-red-600",
    };
  } else {
    return {
      emoji: "🚨",
      text: `${days} days old!`,
      color: "text-red-700 font-semibold",
    };
  }
}
