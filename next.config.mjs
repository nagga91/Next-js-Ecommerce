/** @type {import('next').NextConfig} */
const nextConfig = {
    images:{
        remotePatterns:[
            {
                protocol:"https",
                hostname:"png.pngtree.com",
                port:"",
                pathname:"/png-clipart/20190611/original/**",
                search:""
            },
            {
                protocol:"https",
                hostname:"fakestoreapi.com",
                port:"",
                pathname:"/img/**",
                search:""
            },
            {
                protocol:'https',
                hostname:"www.shutterstock.com",
                pathname:"/image-photo/**"
            },
             {
                protocol:'https',
                hostname:"www.shutterstock.com",
                pathname:"/image-vector/**"
            },
            {   protocol:"https",
                hostname:"lealfre.com",
                pathname:"/cdn/shop/files/**"
            }
        ]
        // domains:["https://png.pngtree.com/"]
    }
};

export default nextConfig;
