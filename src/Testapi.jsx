import { useState } from "react";
import { Button, Card, CardBody, CardHeader, Table } from "react-bootstrap"

export default function Testapi(){
 
const [products, setProducts] = useState([]); 
     
    function handleApiCall(){
        //here is the code to call api
        fetch("https://fakestoreapi.com/products")
        .then((response) => response.json())
        //since the respnse is not in json format it is converted into json format
        .then((data) => setProducts(data));
        // the data received as json formatis set into a usestate variable named products
    }

    return(
        <div>
            <p>API - Application Programming Interface</p>
            <button onClick={handleApiCall}>Call api
            </button>
            <Card>
                <CardHeader>
                    <h1>View Products here</h1>
                </CardHeader>
                <CardBody>
                    <Table striped bordered hover responsive>
                        <thead>
                            <tr>
                                <th>
                                    id
                                </th>
                                <th>
                                    Image
                                </th>
                                <th>
                                    Title 
                                </th>
                                <th>
                                    Description
                                </th>
                                <th>
                                    Category
                                </th>
                                <th>
                                    Rate
                                </th>
                                <th>
                                    Count
                                </th>
                                </tr>
                        </thead>
                        <tbody>
                            {products.map((pdt, id) =>{
                                return(
                                    <tr key={id}>
                                        <td>
                                            {id+1}
                                        </td>
                                        <td>
                                            <img src={pdt.image} alt="" style={{ width: "100px"}}/>
                                        </td>
                                        <td>
                                            {pdt.title}
                                        </td>
                                        <td>
                                            {pdt.description}
                                        </td>
                                        <td>
                                            {pdt.category}
                                        </td>
                                        <td>
                                            {pdt.rating.rate}
                                        </td>
                                        <td>
                                            {pdt.rating.count}
                                        </td>   
                                        <td>
                                            {pdt.price}
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </Table>
                </CardBody>
            </Card>
        </div>
    )
}