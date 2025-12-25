import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({envFilePath:".env",isGlobal:true}),
    TypeOrmModule.forRoot({
       type:'postgres',
       host:"postgres",
       username:'postgres',
       port:Number(process.env.PG_PORT),
       database:process.env.POSTGRES_DB,
       password:process.env.POSTGRES_PASSWORD,
       autoLoadEntities:true,
       synchronize:true
    })
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
