import React from 'react';
import { Grid } from '@material-ui/core';
import Product from './Product/Product';
import useStyles from './styles';
const products = [
    { id: 1, name: 'Shoes', description: 'Running Shoes.', price: '$5', image:'https://www.solereview.com/wp-content/uploads/2021/05/Best_beginner_running_shoes_2021.jpg' },
    { id: 2, name: 'MacBook', description: 'Apple MacBook.', price: '$10', image:'https://www.zdnet.com/a/hub/i/2020/11/10/52a30c8c-5bc2-4301-820f-6490424f0ee2/apple-macbook-air-with-m1.png' },
];

const Products = () => {
    const classes=useStyles();
    return (
        <main className={classes.content}>
            <div className={classes.toolbar} />
            <Grid container justify="center" spacing={4}>
                {products.map((product) => (
                    <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
                        <Product product={product} />
                    </Grid>
                ))}
            </Grid>
        </main>
    );

}

export default Products;