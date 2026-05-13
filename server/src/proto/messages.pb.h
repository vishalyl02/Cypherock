
#ifndef PB_MESSAGES_PB_H_INCLUDED
#define PB_MESSAGES_PB_H_INCLUDED
#include <pb.h>

#if PB_PROTO_HEADER_VERSION != 40
#error Regenerate this file with the current version of nanopb generator.
#endif


typedef struct _OTSetup {
    pb_callback_t public_key;
    pb_callback_t random_seed;
} OTSetup;

typedef struct _OTResponse {
    pb_callback_t encrypted_values;
} OTResponse;

typedef struct _ShareResult {
    pb_callback_t server_share;
} ShareResult;


#ifdef __cplusplus
extern "C" {
#endif


#define OTSetup_init_default                     {{{NULL}, NULL}, {{NULL}, NULL}}
#define OTResponse_init_default                  {{{NULL}, NULL}}
#define ShareResult_init_default                 {{{NULL}, NULL}}
#define OTSetup_init_zero                        {{{NULL}, NULL}, {{NULL}, NULL}}
#define OTResponse_init_zero                     {{{NULL}, NULL}}
#define ShareResult_init_zero                    {{{NULL}, NULL}}


#define OTSetup_public_key_tag                   1
#define OTSetup_random_seed_tag                  2
#define OTResponse_encrypted_values_tag          1
#define ShareResult_server_share_tag             1


#define OTSetup_FIELDLIST(X, a) \
X(a, CALLBACK, REQUIRED, BYTES,    public_key,        1) \
X(a, CALLBACK, REQUIRED, BYTES,    random_seed,       2)
#define OTSetup_CALLBACK pb_default_field_callback
#define OTSetup_DEFAULT NULL

#define OTResponse_FIELDLIST(X, a) \
X(a, CALLBACK, REPEATED, BYTES,    encrypted_values,   1)
#define OTResponse_CALLBACK pb_default_field_callback
#define OTResponse_DEFAULT NULL

#define ShareResult_FIELDLIST(X, a) \
X(a, CALLBACK, REQUIRED, BYTES,    server_share,      1)
#define ShareResult_CALLBACK pb_default_field_callback
#define ShareResult_DEFAULT NULL

extern const pb_msgdesc_t OTSetup_msg;
extern const pb_msgdesc_t OTResponse_msg;
extern const pb_msgdesc_t ShareResult_msg;


#define OTSetup_fields &OTSetup_msg
#define OTResponse_fields &OTResponse_msg
#define ShareResult_fields &ShareResult_msg



#ifdef __cplusplus
} /* extern "C" */
#endif

#endif
