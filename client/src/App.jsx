import { useEffect, useRef, useState } from 'react'
import './App.css'
import heroImg from './assets/hero.png'
import POSlog from './assets/logo_POS_round_PNG.png'
import './index.css'
import { dataFile } from './ProductList.tsx'

/*
const Createtable = () =>{

  const theadData = ["ItemPLUCode","Description","Quantity","VAT","PricePerUnit","Total"];


  const tbodyData = [

    {productID:124021,name:"Lamb Curry    ",size:"Std	 ",currency:"R",price:145},
  ]
  return(
  <div>
    <Table theadData={theadData} tbodyData={tbodyData} />
  </div>
  );
};
*/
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
//Display discounts ---Still need to complete---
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
function Display4({ result }) {
  return (
    <div className="display">
      {result}
    </div>
  );
}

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
/*
function checkItemSelected(elem){
  document.getElementById('vatID').disabled != elem.selectedItem;
}
let vatChecked =0;

const VatComp = ({ queryVATPerProd }) => {



  return(

  );
};

*/

function App() {

/*
  const handleButtonClick = (value) =>{
    if(value === '='){
      try{
    setInput(eval(input));
    } catch(error){
      setInput('Error Calculator')
      }
    } else {
    setInput(input + value);
    }
  };
  const [products, setProducts] = useState();
  const [showActive, setShowActive] = useState(false);
  const [activeProducts, setActiveProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [footer, setFooter] = useState(null);
  const [qty, setQty] = useState(0);
  const [price, setUnitPrice] = useState();
  useEffect(() => {
    setActiveProducts(products.setProducts(prod => !prod.completed));
  },[products]);
  useEffect(() => {
    setVisibleTodos(showActive ? activeProducts: products);
  },[showActive, products, activeProducts]);
  useEffect(() => {
  setFooter(
    <footer>
      {activeTodos.length} todos left
    </footer>
  );
  },[activeTodos]);
*/
  //const [plu, setPlu] = useState(0);
/*
  function NewPLUorProduct({}){
    const [text,setText] = useState('');

    function handleAddClick(){
      setText('');
      onAdd(createPluOrProduct(text));
    }
  }*/
const [stateForCheckBox, setCheckBox]= useState(false);
const [exVatProdVal2] = useState(0)

const [selectOption, setSelectionOption] = useState(["Yes","No"])


const [selectedItem, setItem] = useState('');
const keyid = dataFile.map(d => d.productID === selectedItem);

const handleChange = (e, { value }) =>{
    setItem(e.target.value)
      console.log("Value Selected")
  }
const [quantity, setQuantity] = useState(0);
const [quantity2, setQuantity2] = useState(0);
const [quantity3, setQuantity3] = useState(0);
/*
const DropDown = () => {
  const [selectPrice, selectedValue] = useState(null);
  const handleChange = () =>{
    selectedValue(e.target.value)
  }
  console.log("Value Selected")
}
*/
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
const[pricevalue, setPriceVal] = useState('');
const[pricevalue2 , setPriceVal2] = useState('');
const[pricevalue3 , setPriceVal3] = useState('');
const handleCheckBox2 = () => {
  if(document.getElementById('vatID2') !== disabled)
  setCheckBox(true);
  else
  {
  setCheckBox(false)
  exVatProdVal2 = pricevalue2 * 85/100

  }
}
const handleNegativePriceVal = () =>{
  if(prodSingleLineTot<0)
    setPriceVal('');
  else
    setPriceVal>0;
}
const handleClearforTable =()=>{
    setPriceVal('0');
}
const [input,setInput] = useState('');
const [input2] = useState('');
const [name, SetName] = useState('');

  const [queryVat, setVatQuery] = useState('');
const reference = useRef(null);
    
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
const prodSingleLineTot2 = handleProductLine2();
const prodSingleLineTot3 = handleProductLine3();
const prodSingleLineTot = pricevalue *input * quantity;

const subtotal = prodSingleLineTot + prodSingleLineTot2 + prodSingleLineTot3;
/*
const onDoubleClickHandler= () =>{
    console.log("You have Clicked Twice");
    document.getElementById("demo2").innerHTML =+ input + ('1');
}
*/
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

  //const [result, setResult] = useState(0);
 // const [result2, setResult2] = useState(0);
let result =0
  const addMinusMultipleFunction = () => {
   // const isOps = (e) => operators.includes(e);
   // let exp = ["+", "-", "*","."]
   // console.log(exp.map(x => isOps(x) ? x + "is operator ": x))
    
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
  /*
  const AddDiscountFunction= () =>{
    switch(value2)
    {
      case "%":
      return result =  subtotal * (Number(value)/Number(value3));
    }
  }
const discount =AddDiscountFunction();
*/
  const removeNaN = () =>{
    if(subtotal!=undefined)
    {
      return subtotal;
    }
    else
    {
      return 0;
    }
  }
// Clears the Calculator to NIL for Fresh Restart Calculations


const ClearAll = () => {
 setValue('')
 setValue2('')
 setValue3('')
}
const subtotalValAfterDiscount = (Math.floor(subtotal));
const vatAmt = (pricevalue2 * quantity2 * (queryVat/100)) + (pricevalue3 * quantity3 * (queryVat3/100));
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
  <button className='button' id='number+' onClick={ClearAll}>Clear All</button>
<button className='button' id='number-'value={setPriceVal}>Add Price</button>
<button className='button'  id='number*' value={'*'}>PLU</button>
<button className='button'  id='number*' value={'*'}>Discount%</button>


</div>

  <p id='demo2'>{input2}</p>
        <>
          <table>
            <tr>
                <th>Item/PLU Code </th>
                <br></br>
                <th>Description </th>
                <br></br>
                <th>Quantity </th>
                <br></br>
                <th>VAT Item</th>
                <br></br>
                <th>Price Per Unit </th>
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
          className="counter"
          onClick={() => setQuantity((quantity) => quantity + 1)}>
          +
        </button>
                <button
          type="button"
          className="counter"
          onClick={handleDecrement}>
          -
        </button>
                <br></br>
                <td>
                </td>
                <br></br>
                <td></td>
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
                  <select  className='counter'  name="cars" id="cars">
                  {dataFile.map(d =>(
                  <option id='selectOption' value={pricevalue} key={d.productID}>{d.name}{d.size}{d.currency}{(d.price)}</option>
                  ))}
                </select></td>
                <br></br>
                <td onClick={updateQuantity2} >{quantity2}</td>
          <button
          type="button"
          className="counter"
          onClick={() => setQuantity2((quantity2) => quantity2 + 1)}>
          +
        </button>
                <button
          type="button"
          className="counter"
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
          className="counter"
          onClick={() => setQuantity3((quantity3) => quantity3 + 1)}>
          +
        </button>
                <button
          type="button"
          className="counter"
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
              <td>Subtotal</td>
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
              <td>Discounts(%)</td>
              <Display2 value2 = {value2}></Display2>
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
              <Display3 value3={value3}></Display3>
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
          </table>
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
