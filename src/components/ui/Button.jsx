
const Button = ({label="Click Here", onClick}) => {
  return (
    <div
    className="bg-primary text-primary-foreground py-2.5 rounded-[8px] w-auto text-center cursor-pointer hover:bg-black hover:rounded-full text-sm md:text-lg"
    onClick={onClick}>
      {label}
    </div>
  );
};

export default Button;