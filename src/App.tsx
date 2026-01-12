
// ACTIVIDAD AUTONOMA 1 - DARIO HERRERA

import React, { useState } from "react";

function App() {

  /*
    Ejercicio 1: Crear una función con parámetros que permita calcular el área de un cuadrado.
  */
  function areaCuadrado(lado: number): number {
    return lado * lado;
  }

  /*
    Ejercicio 2: Desarrolle una función que reciba un arreglo como parámetro y como resultado retorne la suma 
    de los elementos del arreglo. 
  */
  function sumaArreglo(numeros: number[]): number {
    let suma = 0;
    for (let i = 0; i < numeros.length; i++) {
      suma += numeros[i];
    }
    return suma;
  }

  /*
    Ejercicio 3: Del siguiente arreglo devolver un nuevo arreglo con los valores divididos para 5.
  */
  const arreglo = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
  const arregloDividido = arreglo.map((valor) => valor / 5);

  /*
    Ejercicio 4: Identificar números pares e impares.
  */
  const numeros = [1, 2, 3, 4];
  const parImpar = numeros.map((num) => (num % 2 === 0 ? "par" : "impar"));

  /*
    Ejercicio 5: Arreglo mixto.
  */
  const datos: (number | string)[] = [7, 5, "sistemas", "hola", "adios", 2];

  const textos = datos.filter((d) => typeof d === "string") as string[];
  const nums = datos.filter((d) => typeof d === "number") as number[];

  let textoMayor = textos[0];
  for (let i = 1; i < textos.length; i++) {
    if (textos[i].length > textoMayor.length) {
      textoMayor = textos[i];
    }
  }

  const a = nums[0];
  const b = nums[1];
  const c = nums[2];

  /*
    Ejercicio 6: Arreglo de objetos alumno y cálculo del promedio.
  */
  interface Alumno {
    nombre: string;
    edad: number;
    calificacion: number;
  }

  const alumnos: Alumno[] = [
    { nombre: "Viviana", edad: 19, calificacion: 10 },
    { nombre: "Wendy", edad: 20, calificacion: 8 },
    { nombre: "Gerson", edad: 18, calificacion: 9 },
  ];

  function promedioCalificaciones(alumnos: Alumno[]): number {
    let suma = 0;
    for (let i = 0; i < alumnos.length; i++) {
      suma += alumnos[i].calificacion;
    }
    return suma / alumnos.length;
  }

  /*
    Ejercicio 7: Acumulador de 5 usando useState.
  */
  const [contador, setContador] = useState<number>(25);

  function incrementar() {
    setContador(contador + 5);
  }

  function disminuir() {
    setContador(contador - 5);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Actividad Autónoma 1</h1>

      <h2>1. Área del cuadrado</h2>
      <p>Área (lado 4): {areaCuadrado(4)}</p>

      <h2>2. Suma del arreglo</h2>
      <p>Suma [1,2,3,4,5]: {sumaArreglo([1, 2, 3, 4, 5])}</p>

      <h2>3. Arreglo dividido para 5</h2>
      <p>{arregloDividido.join(", ")}</p>

      <h2>4. Números pares e impares</h2>
      <p>{parImpar.join(", ")}</p>

      <h2>5. Arreglo mixto</h2>
      <p>Texto mayor: {textoMayor}</p>
      <p>Suma: {a + b + c}</p>
      <p>Resta: {a - b - c}</p>
      <p>Multiplicación: {a * b * c}</p>
      <p>División: {a / b / c}</p>
      <p>Módulo: {a % b}</p>

      <h2>6. Promedio de calificaciones</h2>
      <p>Promedio: {promedioCalificaciones(alumnos)}</p>

      <h2>7. Acumulador de 5</h2>
      <p style={{ fontSize: "24px", fontWeight: "bold" }}>{contador}</p>
      <button onClick={incrementar}>+5</button>
      <button onClick={disminuir} style={{ marginLeft: "10px" }}>
        -5
      </button>
    </div>
  );
}

export default App;

