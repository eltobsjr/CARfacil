import ChatWindow from "@/components/Chat/ChatWindow";

interface Props {
  searchParams: { car?: string };
}

export default function ChatPage({ searchParams }: Props) {
  const numeroCar = searchParams.car?.trim() || undefined;
  return <ChatWindow numeroCar={numeroCar} />;
}
