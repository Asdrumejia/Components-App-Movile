import ThemeCard from '@/presentation/shared/ThemedCard';
import ThemedView from '@/presentation/shared/ThemedView';
import ThemedSwitch from '@/presentation/shared/ThemeSwitch';
import { useState } from 'react';


const Switches = () => {

  const [ state, setState ] = useState({
    isActive: true,
    isHungry: false,
    isHappy: true
  });

  // const toggleSwitch = (value: boolean) => {
  //   setState({...state, isActive: value})
  // };

  return (
    <ThemedView margin className='mt-2'>

      <ThemeCard>
        {/* <Switch
           trackColor={{false: '#767577', true: '#81b0ff'}}
           thumbColor={state.isActive ? '#f5dd4b' : '#f4f3f4'}
           ios_backgroundColor="#3e3e3e"
           onValueChange={toggleSwitch}
           value={state.isActive}
           /> */}

        <ThemedSwitch
          text= 'Activo'
          className='mb-4'
          value={state.isActive}
          onValueChange={(value: boolean) => setState({...state, isActive: value})}
        />  

        <ThemedSwitch
          text= 'Hambriento'
          className='mb-4'
          value={state.isHungry}
          onValueChange={(value: boolean) => setState({...state, isHungry: value})}
        />  

        <ThemedSwitch
          text= 'Contento'
          className='mb-4'
          value={state.isHappy}
          onValueChange={(value: boolean) => setState({...state, isHappy: value})}
        /> 
      </ThemeCard>

    </ThemedView>
  );
};


export default Switches;
