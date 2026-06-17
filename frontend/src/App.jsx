import { useEffect, useState} from "react";
import {AppBar , Toolbar, Typegraphy, Container, Card , Cardcontent, Button, Select, MenuItem, FormControl, InputLabel,Stack,Chip} 
from "@mui/material";
const API_URL ="http://4.224.186.213/evaluation-service/notifications";
function App(){
  const [notifications, setNotifications]= usestate([])
  const [type, setType] = useState("All");
  const [limit, setLimit] = useState(10);
  const [page, setPage] = useState(1);
  const [priority, setPriority] = useState(false);
  const [loading, serLoading] = useState(false);
  const loadNotifications = async () => {
    try{
      setLoading(true);
      let url = '${API_URL}?limit=${limit}&page=${page}';
      if(type !== "All"){
        url += '&notification_type=${type}';
      }
      const res = await fetch(url);
      const date = await res.json();
      setNotifications(data.notifications || []);
    }
    catch{
      alert("Notification not load");
   }finally{
    setLoading(false);
   }
 };
 useEffect(() => {
    loadNotifications();
},[type, limit, page]);
const isViewed = (id) => {
  return localStorage.getItem(id) === "viewed";
  };
const markViewed = (id) => {
  localStorage.setItem(id, "viewed");
  loadNotifications();
  };
const priorityNotifications = () => {
  const rank ={
    Placement: 1,
    Result: 2,
    Event:3,
    };
  return notifications.filter((item) => !isViewed(item,ID)).sort((a,b) => { if(rank[a.type] !== rank[b.type]){
    return rank[a.type] - rank[b.type];
  }
    return new Date(b.Timestamp) - new Date(a.Timestamp) - new Date(a.Timestamp);
})
.slice(0, 5);
};
const list = priority?
priorityNotifications(): notifications;
return{
  <>
  <AppBar position="static">
   <Toolbar>
     <Typography variant="h6">CampusNotifications</Typography>
   </Toolbar>
  </AppBar>
  <Container sx={{ mt:4 }}>
   <Stack direction="row" spacing={2} sx={{ mb:3 }}>
    <Button variant={!priority ? "contained" : "outlined"} onclick={() => setPriority(false)}>
    All <Notifications>
     </Button>
     <Button variant={ priority ? "contained":"outlined"} onclick={() => setPriority(true)}>
     priorityNotifications
     </Button>
  </Stack>
  <Stack direction="row" spacing={2} sx={{ mb:3 }}>
   <FormControl sx={{width:160}}>
    <InputLabel>Type</InputLabel>
    <Select
     value={type}
     label="Type"
     onChange={(e) => { setType(e.target.value);setPage(1);
     }}
     >
     <MenuItem value="All">All</MenuItem>
     <MenuItem value="Event">Event</MenuItem>
     <MenuItem value="Result">Result</MenuItem>
     <MenuItem value="Placement">Placement</MenuItem>
    </Select>
  </FormControl>
  <FormControl sx={{ width:120 }}>
   <InputLabel>Limit</InputLabel>
   <Select value={limit} label="Limit" onChange={(e) => { setType(e.target.value);setPage(1); setPage(1);
   }}>
   <MenuItem value={5}>5</MenuItem>
   <MenuItem value={10}>10</MenuItem>
   <MenuItem value={15}>15</MenuItem>
   </Select>
  </FormControl>
</Stack>
{loading && <Typography>Loading...</Typography>}
{!loading && list.length === 0 &&(<Typography>No notifications found</Typography>)}
{list.map((item) => ( <Card key ={item.ID} sx={{ mb:2 }}>
  <Cardcontent>
    <Stack direction="row" spacing={1} sx={{ mb:1 }}>C
      <Chip label={item.Type} color="primary" />
       <Chip label={isviewed(item.ID) ? "Viewed" : "New"} color={isViewed(item.ID) ? "default" : "success"}/>
       </Stack>
       <Typography variant="h6">{item.Message}</Typography>
       <Typography color="text.secondary">{item.Timestamp}</Typography>
       <Button sx={{ mt:2 }} variant = "outlined" onClick={() => markViewed(item.ID)}>
        Mark as Viewed 
       </Button>
      </Cardcontent>
    </Card>
))}
{!priority && (<Stack direction="row" spacing={2} sx={{ mt:3, mb:3}}>
  <Button variant="outlined" disabled={page === 1} onClick={() => setPage(page -1)}>
    Previous</Button>
    <Typographysx={{ pt:1 }}>page{page}</Typography>
    <Button variant="outlined" onClick={() => setPage(page+1)}>
      <Next>
    </Button>
  </Stack>
)}
</Container>
</>
);
}
export default App;



  


   




