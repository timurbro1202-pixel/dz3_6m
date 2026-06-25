import {useCounterStore} from './store';

const Num = () => {
    const count = useCounterStore((state) => state.count);
    return (        
        <div>
            <h1>{count}</h1>
        </div>
    );
}

export default Num;