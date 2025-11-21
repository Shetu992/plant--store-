import { createBrowserRouter } from "react-router";
import Home from "./Layout/Home";
import About from "./Pages/About";
import Root from "./Root";
import PlantsType from "./Pages/PlantsType";
import Contuct from "./Pages/Contuct";
import Shop from "./Pages/Shop";
import Login from "./Pages/Login";

const router = createBrowserRouter([
    {
        path: '/',
        element: <Root></Root>,
        children: [
            {
                path:"/",
                element:<Home></Home>
            },
             {
                path:"/about",
                element:<About></About>
            },
            {
                path:"/plants",
                element:<PlantsType></PlantsType>
            },
             {
                path:"/shop",
                element:<Shop></Shop>
            },
            {
                path:"/contuct",
                element:<Contuct></Contuct>
            },
            {
                path: "/login",
                element: <Login></Login>
            }
        ]
       
        
    }
])

export default router