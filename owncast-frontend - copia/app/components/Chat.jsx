export default function Chat() {
  return (
    <div className="w-full h-full bg-gray-900 rounded-xl p-2">
      <iframe
        src="http://TU-IP:8080/embed/chat"
        className="w-full h-full rounded-xl border-0"
        allow="fullscreen"
      />
    </div>
  );
}
