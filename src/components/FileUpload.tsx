type Props = {
  onSelect: (file: File) => void;
};

export default function FileUpload({ onSelect }: Props) {
  return (
    <input
      type="file"
      accept=".pdf"
      onChange={(e) => {
        if (e.target.files?.[0]) {
          onSelect(e.target.files[0]);
        }
      }}
    />
  );
}