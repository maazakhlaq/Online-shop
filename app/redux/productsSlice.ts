// redux/features/products/productsSlice.ts
import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { mockProducts, Product } from '../lib/libdata';
 

interface ProductsState {
  items: Product[];
  filteredItems: Product[];
  loading: boolean;
  selectedProduct: Product | null;
  categories: string[];
}

const initialState: ProductsState = {
  items: [],
  filteredItems: [],
  loading: false,
  selectedProduct: null,
  categories: []
};

// Async thunk to fetch products
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockProducts;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
      state.filteredItems = action.payload;
      const uniqueCategories = [...new Set(action.payload.map(p => p.category))];
      state.categories = uniqueCategories;
    },
    setSelectedProduct: (state, action: PayloadAction<Product | null>) => {
      state.selectedProduct = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    filterByCategory: (state, action: PayloadAction<string>) => {
      if (action.payload === 'all') {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(p => p.category === action.payload);
      }
    },
    filterByPrice: (state, action: PayloadAction<{ min: number; max: number }>) => {
      state.filteredItems = state.items.filter(
        p => p.price >= action.payload.min && p.price <= action.payload.max
      );
    },
    sortProducts: (state, action: PayloadAction<string>) => {
      switch(action.payload) {
        case 'price-low':
          state.filteredItems = [...state.filteredItems].sort((a,b) => a.price - b.price);
          break;
        case 'price-high':
          state.filteredItems = [...state.filteredItems].sort((a,b) => b.price - a.price);
          break;
        case 'rating':
          state.filteredItems = [...state.filteredItems].sort((a,b) => b.rating.rate - a.rating.rate);
          break;
        default:
          state.filteredItems = state.items;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload;
        const uniqueCategories = [...new Set(action.payload.map(p => p.category))];
        state.categories = uniqueCategories;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
      });
  }
});

export const { 
  setProducts, 
  setSelectedProduct, 
  setLoading, 
  filterByCategory, 
  filterByPrice,
  sortProducts 
} = productsSlice.actions;

export default productsSlice.reducer;