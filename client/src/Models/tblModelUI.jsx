import TableHeadItem from "./tblHead";
import TableRow from "./tblRow";
/*
interface Column {
    ItemPLUCode:number,
	Description:string,
	Quantity:number,
	VAT:number,
	PricePerUnit:number,
	Total:number, 
}
interface Rows{
    lineID:string
}
*/
const Table = ({theadData, tbodyData, customClass}) =>{
return(
	<table className={customClass}>
		<thead>
		<tr>
			{theadData.map((h) => {
				return <TableHeadItem key={h} item={h}/>
			})}
		</tr>
		</thead>
		<tbody>
			{tbodyData.map((item) =>{

				return <TableRow key={item.id} data={item.items}></TableRow>
			})}
		</tbody>
	</table>
);
}
export default Table;