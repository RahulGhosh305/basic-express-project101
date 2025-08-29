import app from './app';
import config from './app/config';
import mongoose from 'mongoose';

async function bootstrap() {
  try {
    await mongoose.connect(config.MONGO_URL as string);
    app.listen(config.PORT, () => {
      console.log(`Server is running on http://localhost:${config.PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
}

bootstrap();
