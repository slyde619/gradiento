const variantClasses = {
  horizontal: "gradient-border-horizontal",
  vertical: "gradient-border-vertical",
  diagonal: "gradient-border-diagonal",
  tri: "gradient-border-tri",
  rainbow: "gradient-border-rainbow",
  conic: "gradient-border-conic",
};

export const GradientBorderCard = ({
  children,
  className,
  variant = "diagonal",
  animated = false,
  glow = false,
  thick = false,
  style,
}) => {
  const classes = [
    "gradient-border",
    "p-6",
    variantClasses[variant],
    animated && "gradient-border-animated",
    glow && "gradient-border-glow",
    thick && "gradient-border-thick",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} style={style}>
      {children}
    </div>
  );
};
