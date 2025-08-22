function Wrapper({ title, Icon, children, className, titleData = "Rishikesh Cart" }) {
  return (
    <div
      className={`flex py-5 flex-col -space-t-3 ph ${className}`}
      title={titleData}
    >
      {title && (
        <div className="flex gap-1 items-center bg-transparent">
          <Icon size={30} />
          <span className="text-[calc(20px+2vw)] capitalize">{title}</span>
        </div>
      )}
      {children}
    </div>
  );
}

export default Wrapper;
