import NavBar from './navbar';
function CardResult() {
    const Names = [
      { n: 'Ferrari',link:'https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bHV4dXJ5JTIwY2FyfGVufDB8fDB8fHww' },
       { n: 'Rolls Royse',link:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbFrA_7LMx3qio7MZRhKdk5D8Pmbn7g0TCCA&s' },
       {n:'Lambo',link:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrKketPTV-RGoFd-o5GSfjJQx1hvwTyJRhDg&s'},
       {n:'Masuratiy',link:'https://cdn.motor1.com/images/mgl/AkQ6OL/s3/maserati-quattroporte-grand-finale-front-3-4.jpg'}
      ];
    const Annalist = Names.map((mapper) => <NavBar name={mapper.n}  link={mapper.link}/>);
    
    return (
      <div className='Boxes'>
        
      {Annalist}
      

      </div>
        
    );
}
export default CardResult