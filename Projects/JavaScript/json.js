let data = "{\"product_id\":\"SNK-2047-BLK\",\"name\":\"AirStride Pro Runner\",\"brand\":\"StrideX\",\"category\":\"Running Shoes\",\"price\":{\"original\":129.99,\"discounted\":99.99,\"currency\":\"USD\"},\"in_stock\":true,\"rating\":{\"average\":4.7,\"total_reviews\":382},\"variants\":[{\"size\":9,\"color\":\"Black/White\",\"sku\":\"SNK-2047-BLK-9\",\"quantity_available\":14},{\"size\":10,\"color\":\"Black/White\",\"sku\":\"SNK-2047-BLK-10\",\"quantity_available\":3},{\"size\":9,\"color\":\"Navy/Red\",\"sku\":\"SNK-2047-NVY-9\",\"quantity_available\":0}],\"images\":[\"https://shop.stridex.com/images/airstride-pro-front.jpg\",\"https://shop.stridex.com/images/airstride-pro-side.jpg\"],\"tags\":[\"running\",\"lightweight\",\"cushioned\",\"mens\"],\"created_at\":\"2025-11-03T08:45:00Z\",\"updated_at\":\"2026-05-20T14:22:00Z\"}"

let pData = JSON.parse(data);

console.log(pData);

let sData = JSON.stringify(pData);

console.log(sData);

console.log("Name: " + pData.name);
console.log("Category: " + pData.category);
console.log("Size: " + pData.variants[0].size);
console.log("Image: " + pData.images[0]);
console.log("Tag: " + pData.tags[3]);