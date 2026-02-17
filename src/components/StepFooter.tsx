import Button from "./Button";

type Props = {
  onNext?: () => void;
  onBack?: () => void;
};

export default function StepFooter({ onNext, onBack }: Props) {
  return (
    <div
      style={{
        marginTop: 20,
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      {onBack && <Button onClick={onBack}>Geri</Button>}
      {onNext && <Button onClick={onNext}>Devam</Button>}
    </div>
  );
}