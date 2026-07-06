Primero, elegimos utilizar el segundo Figma como referencia para el diseño: https://www.figma.com/community/file/1235135369163092252.

Organizamos el proyecto en carpetas dentro de app/. En components pusimos las partes reutilizables de la aplicación, como los posteos, las historias, la barra de acciones y el perfil. En screens pusimos las pantallas principales, como el inicio, el perfil y el detalle de una publicación. En navigation guardamos la navegación de la app y en services el pedido a la API. Esto nos sirvió para no tener todo junto en App.js y para trabajar de forma más ordenada.
Creamos componentes como PostCard, ActionBar, StoriesBar, ProfileHeader y ProfileGridItem. El feed muestra las publicaciones del inicio, las historias aparecen arriba, cada post tiene imagen, usuario, ubicación, likes y caption, y el perfil muestra la información del usuario con sus publicaciones. También agregamos una pantalla de detalle para ver cada posteo más grande con comentarios y etiquetas.
Los componentes se comunican mediante props. Desde la navegación principal se cargan las publicaciones y se pasan a las pantallas. FeedScreen recibe los posteos y se los pasa a PostCard. Cuando se toca una publicación, se navega a PostDetailScreen enviando la información del posteo seleccionado.
Utilizamos los hooks useState y useEffect. useState lo usamos para guardar información que puede cambiar, como las publicaciones, el estado de carga, los errores y los likes. useEffect lo usamos para que, cuando se abre la app, se haga el pedido a The Cat API con Axios y se traigan imágenes de gatos automáticamente.
El feed está hecho con FlatList, no con map, para cumplir con la optimización pedida. En el perfil también usamos FlatList con numColumns={3} para mostrar las fotos en una grilla de tres columnas.
También configuramos algunas cosas propias de una app móvil, como SafeAreaView para que nada choque con el notch, StatusBar para que se vea bien la barra superior, y el ícono y SplashScreen desde app.json.

Para ejecutar el proyecto:
- Clonar el repositorio de GitHub.
- Abrir la terminal en la carpeta del proyecto.
- Ejecutar npm install.
- Ejecutar npx expo start --tunnel -c.
- Escanear el QR con Expo Go.
- ¡Ya podés mirar nuestro clon móvil de Instagram!
