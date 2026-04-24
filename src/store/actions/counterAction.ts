

type ActionType = { type: string};

const incrementAction = (): ActionType => ({
  type: 'INCREMENT',
});

const decrementAction = (): ActionType => ({
  type: 'DECREMENT',
});

export { incrementAction, decrementAction };
export type { ActionType };

