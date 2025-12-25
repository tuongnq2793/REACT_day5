import { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Header";
import { Container, Typography, Button, Grid, CircularProgress } from "@mui/material";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingUsers, setLoadingUsers] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productResponse = await axios.get("https://fakestoreapi.com/products");
        setProducts(productResponse.data);
        setLoadingProducts(false);
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu sản phẩm:", error);
        setLoadingProducts(false);
      }

      try {
        const userResponse = await axios.get("https://fakestoreapi.com/users");
        setUsers(userResponse.data);
        setLoadingUsers(false);
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu người dùng:", error);
        setLoadingUsers(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Container>
      <Header />
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Typography variant="h6">Quản lý sản phẩm</Typography>
      {loadingProducts ? (
        <CircularProgress />
      ) : (
        <Grid container spacing={2}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <Button variant="outlined" fullWidth>
                <Typography variant="body1">{product.title}</Typography>
                <Typography variant="body2" color="textSecondary">
                  {product.price}$
                </Typography>
              </Button>
            </Grid>
          ))}
        </Grid>
      )}

      <Typography variant="h6" gutterBottom>
        Quản lý users
      </Typography>
      {loadingUsers ? (
        <CircularProgress />
      ) : (
        <Grid container spacing={2}>
          {users.map((user) => (
            <Grid item xs={12} sm={6} md={4} key={user.id}>
              <Button variant="outlined" fullWidth>
                <Typography variant="body1">{user.firstname} {user.lastname}</Typography>
                <Typography variant="body2" color="textSecondary">
                  {user.email}
                </Typography>
              </Button>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default Dashboard;
