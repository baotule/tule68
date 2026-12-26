makeLesson("S087", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Dẫn",
        1
      ],
      [
        "set",
        "Tên",
        "Trăng"
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Báo",
        "Trăng"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Dẫn",
        [
          "-",
          3,
          [
            "var",
            "Dẫn"
          ]
        ]
      ],
      [
        "wear",
        [
          "item",
          [
            "var",
            "Dẫn"
          ],
          "Áo"
        ]
      ],
      [
        "set",
        "Báo",
        [
          "join",
          "Gọi ",
          [
            "var",
            "Tên"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Tên"
          ],
          "Trăng"
        ],
        [
          [
            "set",
            "Tên",
            "Sao"
          ]
        ],
        [
          [
            "set",
            "Tên",
            "Trăng"
          ]
        ]
      ],
      [
        "set",
        "Báo",
        [
          "join",
          "Gọi ",
          [
            "var",
            "Tên"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "hoặc",
          [
            "not",
            [
              "hoặc",
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Dẫn"
                  ],
                  1
                ]
              ],
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Tên"
                  ],
                  "Trăng"
                ]
              ]
            ]
          ],
          [
            "not",
            [
              "hoặc",
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Dẫn"
                  ],
                  2
                ]
              ],
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Tên"
                  ],
                  "Sao"
                ]
              ]
            ]
          ]
        ],
        [
          [
            "add",
            "Đúng",
            1
          ],
          [
            "push",
            [
              "join",
              "Thỏ: ",
              [
                "var",
                "Tên"
              ]
            ],
            "Dãy"
          ],
          [
            "say",
            [
              "join",
              "Thỏ là ",
              [
                "var",
                "Tên"
              ]
            ]
          ]
        ],
        [
          [
            "add",
            "Sai",
            1
          ],
          [
            "set",
            "Báo",
            "Chưa đúng vai"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "either",
        [
          "hoặc",
          [
            "not",
            [
              "hoặc",
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Dẫn"
                  ],
                  1
                ]
              ],
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Tên"
                  ],
                  "Sao"
                ]
              ]
            ]
          ],
          [
            "not",
            [
              "hoặc",
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Dẫn"
                  ],
                  2
                ]
              ],
              [
                "not",
                [
                  "=",
                  [
                    "var",
                    "Tên"
                  ],
                  "Trăng"
                ]
              ]
            ]
          ]
        ],
        [
          [
            "add",
            "Đúng",
            1
          ],
          [
            "push",
            [
              "join",
              "Cáo: ",
              [
                "var",
                "Tên"
              ]
            ],
            "Dãy"
          ],
          [
            "say",
            [
              "join",
              "Cáo là ",
              [
                "var",
                "Tên"
              ]
            ]
          ]
        ],
        [
          [
            "add",
            "Sai",
            1
          ],
          [
            "set",
            "Báo",
            "Chưa đúng vai"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Dẫn",
    "Tên",
    "Đúng",
    "Sai",
    "Báo"
  ],
  "lists": {
    "Dãy": [],
    "Áo": [
      "Một",
      "Hai"
    ]
  },
  "hiddenVars": [
    "Tên"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        1,
        1,
        1,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Dẫn"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Dẫn": 1,
    "Tên": "Trăng",
    "Đúng": 1,
    "Sai": 1,
    "list": "Thỏ: Trăng",
    "say": "Thỏ là Trăng"
  },
  "hint": "Đổi vai:Thêm tên bí mật thứ ba.",
  "positions": [
    [
      -140,
      -40
    ],
    [
      120,
      -40
    ],
    [
      0,
      100
    ],
    [
      0,
      -110
    ]
  ],
  "upright": true,
  "sizes": [
    31,
    30,
    28,
    72
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Mặt nạ đổi người dẫn: lúc Thỏ thì tên bí mật Thỏ=Trăng, Cáo=Sao; lúc Cáo dẫn thì đảo tên. Bấm Bạn nhỏ để gọi lần lượt Trăng/Sao (tên hiện trong Báo). Bấm nhân vật em đoán đúng vai; chỉ vai có tên khớp được nói. Đổi người dẫn và thử lại.",
    "call": "Khán giả ghép vai với nhân vật",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Dẫn": 1,
          "Tên": "Trăng",
          "Đúng": 1,
          "Sai": 1,
          "list": "Thỏ: Trăng",
          "say": "Thỏ là Trăng"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Dẫn": 2,
          "Tên": "Trăng",
          "Đúng": 1,
          "list": "Cáo: Trăng"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Dẫn": 2,
          "Tên": "Sao",
          "Đúng": 2,
          "list": "Cáo: Sao,Thỏ: Sao"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      320,
      12,
      148,
      110
    ]
  },
  "printCompact": true
});
