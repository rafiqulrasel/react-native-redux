

type ActionType = { type: string, value: number };

const incrementValueAction = (value:number): ActionType => ({
  type: 'INCREMENT_COUNTER',
  value:value
});

const decrementValueAction = (value:number): ActionType => ({
  type: 'DECREMENT_COUNTER',
  value:value
});

export { incrementValueAction, decrementValueAction };
export type { ActionType };
