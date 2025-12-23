import ThemeMode from "./ThemeMode";
import ThemeColor from "./ThemeColor";
const NavigationBar = () => {  
  return (
    <div className="container d-flex align-items-center justify-content-between py-3">
      <h4 className="m-0 p-0 fw-bolder">
        <span className="text-primary">SP.</span>Dev
      </h4>

      <div className="d-flex align-items-center gap-4">
        <div className="d-flex align-items-center gap-3">
          {["facebook", "instagram", "linkedin"].map((social) => (
            <a key={social} href="#" className="text-decoration-none">
              <img src={`/${social}.png`} width="25" height="25" alt={social} />
            </a>
          ))}
        </div>
        <div className="d-flex align-items-center">
          <ThemeMode />
          <ThemeColor />
        </div>
      </div>
    </div>
  );
};

export default NavigationBar;
