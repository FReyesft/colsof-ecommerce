import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URL'),
        connectionFactory: (connection) => {
          connection.on('connected', () => {
            console.log(`CONECTADO A: ${connection.name}`);
          });
          connection.on('error', (error) => {
            console.error('ERROR CONECTANDOSE', error);
          });
          connection.on('disconnected', () => {
            console.log('DESCONECTADO');
          });
          return connection;
        },
        onConnectionCreate: (connection) => {
          connection.on('error', (error) => {
            console.error('ERROR CONECTANDOSE (onConnectionCreate):', error);
          });
        },
      }),
    }),

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
