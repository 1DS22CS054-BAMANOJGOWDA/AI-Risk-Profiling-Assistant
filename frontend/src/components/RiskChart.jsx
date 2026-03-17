import {
 Chart as ChartJS,
 CategoryScale,
 LinearScale,
 BarElement,
 Title,
 Tooltip,
 Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
 CategoryScale,
 LinearScale,
 BarElement,
 Title,
 Tooltip,
 Legend
);

function RiskChart({analytics}){

 const data = {

  labels:["Low Risk","Medium Risk","High Risk"],

  datasets:[{

   label:"Client Risk Distribution",

   data:[
    analytics.lowRiskCount || 0,
    analytics.mediumRiskCount || 0,
    analytics.highRiskCount || 0
   ],

   backgroundColor:[
    "green",
    "orange",
    "red"
   ]

  }]

 };

 return(

  <div style={{maxWidth:"600px",marginTop:"30px"}}>

   <Bar data={data}/>

  </div>

 );

}

export default RiskChart;