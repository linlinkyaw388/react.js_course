import { redirect, useNavigate, useParams, useSearchParams } from "react-router"

//danamic and static route navlink
//params and  switch params

export function Infopage() {

  const {id} =   useParams();

  const [searchParams] = useSearchParams();
  const query = searchParams.get('query');
  const key = searchParams.get('key');


//navigate route ကိုညွှန်းတာ။
  const navigate =  useNavigate();
  const navigateToHome = ()=>{
    //eg. login out tasks 
    //နောက်ဆက်လုပ်စရာမရှိတော့တဲ့ အခြေနေမှာသုံး။
    navigate('/');

    //redrice just for function no hooks
    redirect('/');
  };

  return (
    <div>
        Infopage - {id} - {query}
        <button onClick={navigateToHome}>Click me</button>
    </div>
    
  )
}

export default Infopage