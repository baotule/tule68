makeLesson("S272", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "dir",
        0
      ],
      [
        "set",
        "Hướng",
        0
      ],
      [
        "set",
        "Bên",
        "Phải"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "turn",
        90
      ],
      [
        "set",
        "Hướng",
        [
          "heading"
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Hướng"
          ],
          90
        ],
        [
          [
            "set",
            "Bên",
            "Trước"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Hướng"
              ],
              -90
            ],
            [
              [
                "set",
                "Bên",
                "Sau"
              ]
            ],
            [
              [
                "either",
                [
                  "=",
                  [
                    "var",
                    "Hướng"
                  ],
                  180
                ],
                [
                  [
                    "set",
                    "Bên",
                    "Trái"
                  ]
                ],
                [
                  [
                    "set",
                    "Bên",
                    "Phải"
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Báo"
      ]
    ],
    [
      0,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "var",
          "Bên"
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "toward",
        "Phao"
      ]
    ],
    [
      3,
      [
        "receive",
        "Báo"
      ],
      [
        "toward",
        "Phao"
      ]
    ]
  ],
  "vars": [
    "Bên",
    "Hướng"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        4,
        3,
        0,
        3,
        0,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bên",
        "Phải"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Hướng": 180,
    "Bên": "Trái",
    "otherDir": 180,
    "say": "Trái",
    "fourthDir": 90
  },
  "hint": "Đổi vị trí:Đặt phao ở phía tây và đổi các kết luận.",
  "positions": [
    [
      -160,
      -105
    ],
    [
      0,
      -20
    ],
    [
      135,
      -20
    ],
    [
      75,
      -20
    ]
  ],
  "upright": false,
  "sizes": [
    25,
    75,
    70,
    75
  ],
  "layers": [
    4,
    2,
    1,
    5
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Phao luôn ở phía đông của thuyền. Bấm Thuyền hướng để xoay mũi 90 độ lần lượt Đông, Nam, Tây, Bắc. Phao ở trước/sau hoặc bên trái/phải tùy hướng đang nhìn; Cá báo vị trí tương đối.",
    "call": "Mũi tên chỉ mạn gần phao",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Hướng": 180,
          "Bên": "Trái",
          "otherDir": 180,
          "say": "Trái",
          "fourthDir": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Hướng": 90,
          "Bên": "Trước",
          "otherDir": 90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Hướng": -90,
          "Bên": "Sau",
          "otherDir": -90
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Hướng": 0,
          "Bên": "Phải",
          "otherDir": 0
        }
      }
    ]
  },
  "rotationStyle": "all around"
});
