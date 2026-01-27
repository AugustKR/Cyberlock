export const loadProgress = (): Record<string, any> => {
  if (typeof window === 'undefined') return {};
  const saved = localStorage.getItem('quizProgress');
  return saved ? JSON.parse(saved) : {};
};

export const saveProgress = (progress: Record<string, any>) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('quizProgress', JSON.stringify(progress));
};

export const loadLeaderboard = (): any[] => {
  if (typeof window === 'undefined') return [];
  const board = localStorage.getItem('leaderboard');
  return board ? JSON.parse(board) : [];
};

export const saveLeaderboard = (board: any[]) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('leaderboard', JSON.stringify(board));
};

export const loadForumData = (): Record<string, any[]> => {
  if (typeof window === 'undefined') return {};
  const data = localStorage.getItem('forumData');
  return data ? JSON.parse(data) : {};
};

export const saveForumData = (data: Record<string, any[]>) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('forumData', JSON.stringify(data));
};

export const generateRoomCode = (): string => {
  return Math.random().toString(36).substr(2, 6).toUpperCase();
};

export const shuffleArray = (arr: any[]) => {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
};
