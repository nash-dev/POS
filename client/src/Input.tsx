

interface IProps{
    handleOnPress: (value: string) => void;
  }

interface IProps{
  input: string,
  error: boolean,
}

export function Input({ input, error }: IProps) {
  return (
    <div className="input-container">
      {error ? <h1>Error</h1> : <h1>{input ? input : "0"}</h1>}
    </div>
  );
}

