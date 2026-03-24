import simpleRestProvider from 'ra-data-simple-rest';
import { DataProvider } from 'react-admin';

const dataProvider : DataProvider = simpleRestProvider('http://localhost:5555');

export default dataProvider;