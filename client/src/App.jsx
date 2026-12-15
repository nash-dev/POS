import { useRef, useState } from 'react'
import './App.css'
import heroImg from './assets/hero.png'
import POSlog from './assets/logo_POS_round_PNG.png'
import './index.css'
import { dataFile } from './ProductList.tsx'

//get device dimension to scale for browser. Need to test for production
function getDeviceDimensions()// get the width and height ofthe viewing device based on its OS
{
    screenWidth = window.screen.width;// get the width
    screenHeight = window.screen.height;// get the height
    var computedPixelRatio =  (window.screen.availWidth / document.documentElement.clientWidth);// a more reliable measure of device pixel ratio due to android firefox bugs...
    computedPixelRatio = window.devicePixelRatio >= computedPixelRatio ? window.devicePixelRatio : computedPixelRatio;  // select whichever value is larger between pixel ratio methods
    if (navigator.userAgent.indexOf('Android') != -1) // if the client is on an android system
    {
        screenWidth = screenWidth / computedPixelRatio;// divide the reported width by the pixel ratio
        screenHeight = screenHeight / computedPixelRatio; // divide the reported height by the pixel ratio
    }
    //alert(screenWidth + " " + screenHeight + " " + window.devicePixelRatio + " " + computedPixelRatio);
}
// Test Table for Display Product Listing
function TableProducts(name, price)
{
  return (
    <div className='counter'>
  <table>
  {
  dataFile.map((prod) =>
    <tr>
      <td><select key={prod.name}> {dataFile.map((p) =>p.name)}
        <option key={prod.name}>{[prod.price]}
        </option>
      </select>
      </td>
      <td>{prod.price}</td>
    </tr>
  )
}
  </table>
</div>
  );
}
// Displaty the calculator values
function Display({ value, value2, value3, result}) {
  return (
    <div className="display">
      {value} {value2} {value3} = {result}
    </div>
    
  );
}
//Display 2 and 4 discounts ---Still need to complete---
function Display2({ discounts }) {
  return (
    <div className="display">
      {discounts}
    </div>
  );
}
// Display VAT amount for invoice 
function Display3({ VAT }) {
  return (
    <div className="display">
      {VAT}
    </div>
  );
}
function Display4({ tips }) {
  return (
    <div className="display">
      {tips}
    </div>
  );
}
// ButtonPanel for Calculator
function ButtonPanel({ onClickButton }) {
  const buttonValues = ['1', '2', '3', '4', '5', '6', '7', '8','','9','0',''];
  return (
    <div className='button-panel'>
      {buttonValues.map((btn) => (
        <button key={btn} onClick={() => onClickButton(btn)}>{btn}</button>
      ))}
    </div>
  );
}
//Operators for Calculator
const operators = ['+','-','*','%']
function ButtonPanelOps({ onClickButton2 }) {
  
  return (
    <div className='button-panel'>
      {operators.map((btn) => (
        <button key={btn} onClick={() => onClickButton2(btn)}>{btn}</button>
      ))}
    </div>
  );
}
function App() {
//Select item set useState variable to store the keyid 
const [selectedItem, setItem] = useState('');
const keyid = dataFile.map(d => d.productID === selectedItem);


const handleSelection = (e) =>{
    setItem(e.target)
      console.log("Value Selected")
      console.log(setItem);
  }


//Stores the quantity variable in a get and set usestate variables
const [quantity, setQuantity] = useState(0);
const [quantity2, setQuantity2] = useState(0);
const [quantity3, setQuantity3] = useState(0);
/*const DropDown = () => {
  const [selectPrice, selectedValue] = useState(null);
  const handleChange = () =>{
    selectedValue(e.target.value)
  }
  console.log("Value Selected")
}*/
//Update for button click to update qauntity for products
const updateQuantity = () =>{
  if(quantity<0)
  setQuantity(0);
else
  setQuantity > 0
}
const updateQuantity2 = () =>{
  if(quantity2<0)
  setQuantity(0);
else
  setQuantity > 0
}
const updateQuantity3 = () =>{
  if(quantity3<0)
  setQuantity(0);
else
  setQuantity > 0
}
//Stores price values when on change occurs or updates
const[pricevalue, setPriceVal] = useState('');
const[pricevalue2 , setPriceVal2] = useState('');
const[pricevalue3 , setPriceVal3] = useState('');
//Handle Negative numbers for price of products
const handleNegativePriceVal = () =>{
  if(prodSingleLineTot<0)
    setPriceVal('');
  else
    setPriceVal>0;
}
const [input,setInput] = useState('');
const [input2] = useState('');
const [name, SetName] = useState('');
const [queryVat1, setVatQuery1] = useState('');
const handleQueryChange1 = (e) => {
    if (e.target.checked){
      setVatQuery1(e.target.value = 15);
    }else if(!e.target.checked) {
      setVatQuery1(e.target.value = 0);
    }
  }
const [queryVat, setVatQuery] = useState('');
const reference = useRef(null);
//Stores value of 15 when checkboxes are clicked for VAT
const handleQueryChange2 = (e) => {
    if (e.target.checked){
      setVatQuery(e.target.value = 15);
    }else if(!e.target.checked) {
      setVatQuery(e.target.value = 0);
    }
  }
const [queryVat3, setVatQuery3] = useState('');
const handleQueryChange3 = (e) => {
    if (e.target.checked){
      setVatQuery3(e.target.value = 15);
    }else if(!e.target.checked) {
      setVatQuery3(e.target.value = 0);
    }
  }
//Calculates product total include or excluding vat depending on whether checkboxes are clicked
const handleProductLine2 = () =>{
  if(queryVat>0)
  {
    return (pricevalue2 * quantity2 )  + (pricevalue2 * quantity2 *queryVat/100);
  }
  else{
    return (pricevalue2 * quantity2 );
  }
}
const handleProductLine3 = () =>{
  if(queryVat3>0)
  {
    return (pricevalue3 * quantity3 )  + (pricevalue3 * quantity3 *queryVat3/100);
  }
  else{
    return (pricevalue3 * quantity3 );
  }
}
const handleProductLine1 = () =>{
  if(queryVat1>0)
  {
    return (pricevalue * quantity )  + (pricevalue * quantity *queryVat1/100);
  }
  else{
    return (pricevalue * quantity );
  }
}
//
const prodSingleLineTot2 = handleProductLine2();
const prodSingleLineTot3 = handleProductLine3();
const prodSingleLineTot = handleProductLine1();
//Calculates subtotals
const subtotal = prodSingleLineTot + prodSingleLineTot2 + prodSingleLineTot3;
/*
const onDoubleClickHandler= () =>{
    console.log("You have Clicked Twice");
    document.getElementById("demo2").innerHTML =+ input + ('1');
}
*/
//Handles operators of different operator functions
/*
useEffect(()=>{
const element = document.getElementById("number+");
element.addEventListener("click",
  function positive(value) {
    document.getElementById("ops").innerHTML = ("+");
  }
);
const element2 = document.getElementById("number-");
element2.addEventListener("click",
  function negavtive() {
    document.getElementById("ops").innerText = ("-");
}
);
const element3 = document.getElementById("number*");
element3.addEventListener("click",
  function multiply() {
    document.getElementById("ops").innerHTML = ('*');
});}
),[];
*/
//Handle Decrement for Quantity Decrease for 3 Lines
const handleDecrement = () =>{
  if(quantity>0)
    setQuantity(quantity - 1)
  else
    setQuantity(0)
}
const handleDecrement2 = () =>{
  if(quantity2>0)
    setQuantity2(quantity2 - 1)
  else
    setQuantity2(0)
}
const handleDecrement3 = () =>{
  if(quantity3>0)
    setQuantity3(quantity3 - 1)
  else
    setQuantity3(0)
}
  const [value, setValue] = useState('');
  const [value2, setValue2] = useState('');
  const [value3, setValue3] = useState('');
//Sets the calculator display to less than 10 digits
  const onClickButton = (btn) => {
    if(value.length <10 && value2 === '')
    setValue(value + btn);
    
    else if(value2.length > 0 && value3.length<10)
    setValue3(value3 + btn);
  }
  const onClickButton2 = (btn) => {
    if(value2.length <1){
      setValue2(value2 + btn) 
    }
    else
      setValue2('')
  }
  //Displays the relevant operator functions to confirm which operator is selected when clicked
  let result =0
  const addMinusMultipleFunction = () => {
    switch(value2)
    {
    case "+":
    return result = Number(value) + Number(value3);
    case "-":
    return result = Number(value) - Number(value3);
    case "*":
    return result = Number(value) * Number(value3);
    case "%":
    return result = (Number(value)/Number(value3)) * 100 + "%";
    }
  }
  //UseState and Function to Handle Gratuity/Tips
  const [gratuity, setGratuity] = useState('');
  const onClickButtonforTipsGratuity = (btn) => {
    if(addMinusMultipleFunction()>0){
      setGratuity(addMinusMultipleFunction);
    }
    else{
      setGratuity('');
    }
  }
    //UseState and Function to Handle Discounts
const [discounts, setDiscount] = useState('');
  const onClickButtonforDiscounts = (btn) => {
    if(addMinusMultipleFunction()>0){
      setDiscount(addMinusMultipleFunction);
    }
    else{
      setDiscount('');
    }
  }
      //UseState and Function to Handle Add price for items not on pricelist

  const onClickButtonforAddPrice = (btn) => {
    if(addMinusMultipleFunction()>0){
      setPriceVal(addMinusMultipleFunction);
    }
    else{
      setPriceVal('');
    }
  }
  
// Clears the Calculator to NIL for Fresh Restart Calculations
const ClearAll = () => {
 setValue('')
 setValue2('')
 setValue3('')
 setDiscount('')
 setGratuity('')
 setPriceVal('')
 setPriceVal2('')
 setPriceVal3('')
}
//Calculates subtotal after discount
const subtotalValAfterDiscount = (Math.floor(subtotal)) - discounts + gratuity;
// Calculate total vat amount per invoice
const vatAmt = (pricevalue * quantity * (queryVat1/100)) + (pricevalue2 * quantity2 * (queryVat/100)) + (pricevalue3 * quantity3 * (queryVat3/100));
// Displays grand total of invoice
const GrandTotal = subtotalValAfterDiscount;



return (
    <>
    <section className='background'>
      <img src={POSlog} className="framework" alt="POS logo" width="100" height="100"/>
    </section>
      <section id="center" className='background'>
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={POSlog} className="framework" alt="React logo" />
          <img src={POSlog} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h2>POS System</h2>   System designed for Browser Use <code>HMR</code>
        </div>

<Display value={value} value2 ={value2} value3={value3} result={addMinusMultipleFunction()}></Display>


      <ButtonPanel onClickButton={onClickButton}></ButtonPanel>
      <ButtonPanelOps onClickButton2={onClickButton2}></ButtonPanelOps>
<div className='button-panel2'>
  <button className='button' onClick={ClearAll}>Clear All</button>
<button className='button' onClick={onClickButtonforAddPrice}>Add Price</button>
<button className='button'  >PLU</button>
<br></br>
<button className='button'  onClick={onClickButtonforDiscounts}>Discount%</button>
<button className='button' onClick={onClickButtonforTipsGratuity}>Add Gratuity</button>


</div>

  <p id='demo2'>{input2}</p>
        <>
        <div class="tablecontainer">
          <table className='col' width='auto' border={1} >
            <tr>
                <th className='col'>Item/PLU Code </th>
                <br></br>
                <th scope="col">Description </th>
                <br></br>
                <th scope="col">Quantity </th>
                <br></br>
                <th scope="col">VAT Item</th>
                <br></br>
                <th scope="col">Price Per Unit </th>
                <br></br>
                <th>Total </th>
            </tr>
            
            <tr>
                <td>
                  <label>Use Keypad</label>
                </td>
                <br></br>
                <p></p>
                <td><label className='hero'>Item Not on Pricelist</label>
                  </td>
                <br></br>
                <td onClick={updateQuantity} >{quantity}</td>
          <button
          type="button"
          className="button-icon"
          onClick={() => setQuantity((quantity) => quantity + 1)}>
          +
        </button>
                <button
          type="button"
          className="button-icon"
          onClick={handleDecrement}>
          -
        </button>
                <br></br>
                <td>    <div ref={reference}>
            <label htmlFor="one" className="block">
              <input
                type="checkbox"
                id="two"
                onChange={handleQueryChange1}
                value="15"
                defaultChecked={0}
                className="m-3"
              />
              {queryVat1}%
              
            </label>
    </div>
                </td>
                <br></br>
                <td>{pricevalue}</td>
                <br></br>
                <td><label onChange={handleNegativePriceVal}>{prodSingleLineTot}</label></td>
                
            </tr>
            <tr>
              <td>
                  <label></label>
                </td>
                <br></br>
                <p></p>
                <td><label className='hero' >Choose Item:</label>
                  <select  onClick={handleSelection} className='counter'  name="cars" id="cars">
                  {dataFile.map(d =>(
                  <option id='selectOption' value={pricevalue} key={d.productID}>{d.name}{d.size}{d.currency}{(d.price)}</option>
                  ))}
                </select></td>
                <br></br>
                <td onClick={updateQuantity2} >{quantity2}</td>
          <button
          type="button"
          className="button-icon"
          onClick={() => setQuantity2((quantity2) => quantity2 + 1)}>
          +
        </button>
                <button
          type="button"
          className="button-icon"
          onClick={handleDecrement2}>
          -
        </button>
                <br></br>
                <td>
                  
      
    <div ref={reference}>
            <label htmlFor="two" className="block">
              <input
                type="checkbox"
                id="two"
                onChange={handleQueryChange2}
                value="15"
                defaultChecked={0}
                className="m-3"
              />
              {queryVat}%
              
            </label>
    </div>
                
                </td>
                <br></br>
                <td>
                  <input className='counter' onLoadedData={keyid.price} type='label' value={pricevalue2} min={0} key={keyid} onChange={e => setPriceVal2(e.target.value)} placeholder='100.00'></input>
                </td>
                <br></br>
                <td><label onChange={setPriceVal2}>{prodSingleLineTot2}</label></td>
            </tr>
            <tr>
              <td>
                  <label></label>
                </td>
                <br></br>
                <p></p>
                <td><label className='hero' for="cars">Choose Item:</label>
                  <select className='counter' id="productsID">
                  {dataFile.map(d =>(
                  <option onChange={setPriceVal} value={pricevalue} key={d.id}>{d.name}{d.size}{d.currency}{d.price}</option>
                  ))}
                </select></td>
                <br></br>
                <td onClick={updateQuantity3} >{quantity3}</td>
                <button
          type="button"
          className="button-icon "
          onClick={() => setQuantity3((quantity3) => quantity3 + 1)}>
          +
        </button>
                <button
          type="button"
          className="button-icon "
          onClick={handleDecrement3}>
          -
        </button>
                <br></br>
                <td>
                      <div ref={reference}>
            <label htmlFor="three" className="block">
              <input
                type="checkbox"
                id="three"
                onChange={handleQueryChange3}
                value="15"
                defaultChecked={0}
                className="m-3"
              />
              {queryVat3}%
              
            </label>
    </div>
                </td>
                <br></br>
                <td>
                  <input className='counter' type='label' value={pricevalue3} min={0} onChange={e => setPriceVal3(e.target.value)} placeholder='45.00'></input>
                </td>
                <br></br>
                <td><label onChange={setPriceVal3}>{prodSingleLineTot3}</label></td>
            </tr>
            <tr>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td>Subtotal(Incl VAT)</td>
              <td></td>
              <td><h2>{subtotalValAfterDiscount}</h2></td>
            </tr>
            <tr>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td>Discounts(% OR AMOUNT)</td>

              <td>{discounts}</td>
              <td onClick={result}></td>
          <td></td>
            </tr>
                        <tr>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td>VAT(15%)</td>
              <td></td>
              <td>{vatAmt}</td>

            </tr>
            <tr>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td>Grand total Incl VAT(15%)</td>
              <td></td>
              <td><h2>{GrandTotal}</h2></td>
            
            </tr>
                        <tr>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td>Gratuity Amount</td>
              <td></td>
              <td>{gratuity}</td>
              <td><h2></h2></td>
            
            </tr>
          </table>
        </div>
        </>

        <div classname = "button-panel">
        {input}{setInput}
        
        <p><button className='counter'>Equals</button><button className='counter'>Price</button><button className='counter'>PLU</button></p>
        <p><button onClick={event => window.location.ancestorOrigins='/api/products'} type="button" className="counter">View Products</button>
        <button onClick="app.emit('NewPLUorProduct()', product)" type="button" className="counter">Add Product</button>
        <button onClick="validateProductData()='/api/products'" type="button" className="counter">Edit Product</button></p>
        <button onClick="res.redirect('/api/orders')" type="button" className="counter">View Orders</button>
        <button onClick="res.redirect('/api/checkout')" type="button" className="counter">Submit Order</button>
      </div>
      </section>
      <div className="ticks"></div>
      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>POS Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://" target="_blank">
                <img className="logo" src={POSlog} alt="" />
                Explore POS System
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={POSlog} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the POS Inaxtor Community</p>
          <ul>
            <li>
              <a href="https://github.com" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>

            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
          </ul>
        </div>
      </section>
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}
export default App
