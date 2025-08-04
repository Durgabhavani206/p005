import React, { Component } from 'react';
import './App.css';
class App extends Component {
  constructor(){        //syntax for implementing syntax
    super();
    this.state = {index: 0, slideCount: 3};    /*we have 3 images so we gave slidecount:3*/
    this.autoSlide = this.autoSlide.bind(this);
  }
  componentDidMount()
  {
   this.interval = setInterval(this.autoSlide, 3000) /*3000=3 seconds*/ /*we can directly call this.autoslide also but if we want some time interval for each image we write like this*/
   
  }
  autoSlide(){    //it is user defined function.so we can give any name
    let nextIndex = (this.state.index + 1) % this.state.slideCount;
    document.getElementById("slideRef").style.transform = `translateX(-${nextIndex * 100}%)`;
    this.setState({index: nextIndex});
  }
  render() {
    const{index, slideCount} =this.state;
    return (
      <>
       <header>
        <div className='logo'>Sliding page - slide {index}</div>
        </header> 
       <section>      
        <div className='slider'> 
          <div className='slides' id='slideRef'>  
            <div className='slide s1'></div> 
            <div className='slide s2'></div> 
            <div className='slide s3'></div> 
          </div>   
        </div>
       </section>
       <footer>
        Copyright @ 2025. All rights reserved.
       </footer>
      </>
    );
  }
}

export default App;
