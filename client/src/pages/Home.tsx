export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30 transition-colors duration-300">
      <div className="max-w-2xl mx-auto px-8 text-center">
        <div className="animate-in fade-in duration-700">
          <h1 
            className="text-6xl md:text-8xl font-bold mb-4 tracking-tight"
            data-testid="text-hello-world"
          >
            Hello{" "}
            <span className="text-primary">
              World
            </span>
          </h1>
          <p 
            className="text-lg md:text-xl font-light text-muted-foreground"
            data-testid="text-subtitle"
          >
            Welcome to your first web application
          </p>
        </div>
      </div>
    </div>
  );
}
