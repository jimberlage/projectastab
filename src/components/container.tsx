import { cn } from "@/lib/utils";

export interface ContainerProps {
  className?: string;
  children?: React.ReactNode;
}

export const Container: React.FC<ContainerProps> = (props) => {
  return (
    <div
      className={cn("mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", props.className)}
    >
      {props.children}
    </div>
  );
};
