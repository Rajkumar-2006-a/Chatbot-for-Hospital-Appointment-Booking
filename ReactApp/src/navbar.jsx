import useBuy from "./ButtonCourse";

function NavBar(r) {
  // Run the logic function and get the result
  const { quantity, inStock, cal } = useBuy();

  return (
    <div className="LoginCard">
      <img src={r.link} alt="" />
      <div className="Details">
        <p>{r.name}</p>
        <button>Login</button>
        
      
        {inStock ? (<button onClick={cal}>Buy Me</button>) :

        (<p style={{ color:'rgb(8, 255, 144)', fontFamily: 'Times New Roman' }}>Out of Stock</p>)
         }

      </div>
    </div>
  );
}

export default NavBar;