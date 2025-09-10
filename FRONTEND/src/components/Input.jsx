import React from 'react';

const Input = () => {
  return (
    <div className='mt-3 bg-black rounded-xl w-full'>
      <form className='h-1/2' action="">
       <div className=' flex flex-col mx-3 h-full justify-between '>
        <h1 className='text-center text-white text-2xl'>AJOUTS DU BLOGS</h1>
        <div className='my-2 border p-4 rounded-lg outline-dotted'>
            <label className='text-xl text-white' htmlFor="Titre">Titre</label> <br />
             <input className="w-full  p-3 rounded-md" type="text" name='Titre' /> <br />
        </div>
        <div className='my-2 border p-4 rounded-lg outline-dotted'>
            <label className='text-xl text-white' htmlFor="Description">Description</label> <br />
             <textarea className='w-full rounded-lg p-5' name="Description" id=""/>
        </div>
        <div className='my-2 border p-4 rounded-lg outline-dotted'>
            <label className='text-xl text-white' htmlFor="Auteur">Auteur</label> <br />
            <input className='w-full p-3 rounded-md' type="text" name="Auteur" id="" placeholder="" /> <br />
        </div>
       <input className=' bg-emerald-700 p-3 rounded-lg text-white selection:outline-double selection:outline-gray-400' type="submit" value="Envoyer" />
       </div>
      </form>
      <div className='w-1/2 mx-auto pb-2'>
        <a className='text-white cursor-pointer hover:text-emerald-700 text-center ml-6' href="">Voir les blos deja disponibles</a>
      </div>
    </div>
  );
}

export default Input;
