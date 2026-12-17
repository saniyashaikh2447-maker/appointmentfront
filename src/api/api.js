import axios from "axios";

var api=axios.create({
    baseURL:"http://localhost:9000/api",
    allowCredendials :true

})
export default  api