makeLesson("S091", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "back",
        "Đêm"
      ],
      [
        "set",
        "Sáng",
        0
      ],
      [
        "set",
        "Phòng",
        0
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "set",
        "Báo",
        "Bật đèn"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        3,
        [
          [
            "push",
            0,
            "Dãy"
          ]
        ]
      ],
      [
        "go",
        -180,
        -95
      ],
      [
        "send",
        "Đèn"
      ],
      [
        "send",
        "Ra"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "i",
        2
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "i",
        3
      ],
      [
        "send",
        "Đổi"
      ]
    ],
    [
      2,
      [
        "receive",
        "Đổi"
      ],
      [
        "either",
        [
          "=",
          [
            "item",
            [
              "var",
              "i"
            ],
            "Dãy"
          ],
          1
        ],
        [
          [
            "replace",
            [
              "var",
              "i"
            ],
            0,
            "Dãy"
          ],
          [
            "add",
            "Sáng",
            -1
          ],
          [
            "set",
            "Báo",
            "Đã tắt"
          ]
        ],
        [
          [
            "either",
            [
              "<",
              [
                "var",
                "Sáng"
              ],
              2
            ],
            [
              [
                "replace",
                [
                  "var",
                  "i"
                ],
                1,
                "Dãy"
              ],
              [
                "add",
                "Sáng",
                1
              ],
              [
                "set",
                "Báo",
                "Đã bật"
              ]
            ],
            [
              [
                "set",
                "Báo",
                "Hết điện"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Đèn"
      ]
    ],
    [
      0,
      [
        "receive",
        "Đèn"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          [
            "×",
            60,
            [
              "item",
              1,
              "Dãy"
            ]
          ],
          35
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đèn"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          [
            "×",
            60,
            [
              "item",
              2,
              "Dãy"
            ]
          ],
          35
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Đèn"
      ],
      [
        "effect",
        "brightness",
        [
          "-",
          [
            "×",
            60,
            [
              "item",
              3,
              "Dãy"
            ]
          ],
          35
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Phòng"
          ],
          3
        ],
        [
          [
            "either",
            [
              "=",
              [
                "item",
                [
                  "+",
                  1,
                  [
                    "var",
                    "Phòng"
                  ]
                ],
                "Dãy"
              ],
              1
            ],
            [
              [
                "add",
                "Phòng",
                1
              ],
              [
                "go",
                [
                  "+",
                  -290,
                  [
                    "×",
                    145,
                    [
                      "var",
                      "Phòng"
                    ]
                  ]
                ],
                -95
              ],
              [
                "set",
                "Báo",
                "Đi tiếp"
              ],
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Phòng"
                  ],
                  3
                ],
                [
                  [
                    "set",
                    "Đến",
                    1
                  ],
                  [
                    "send",
                    "Ra"
                  ]
                ]
              ]
            ],
            [
              [
                "set",
                "Báo",
                "Phòng tối"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Ra"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đến"
          ],
          1
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            "Ra an toàn"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ],
          [
            "say",
            ""
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Sáng",
    "Phòng",
    "Báo",
    "i",
    "Đến"
  ],
  "lists": {
    "Dãy": [
      0,
      0,
      0
    ]
  },
  "hiddenVars": [
    "i"
  ],
  "bugs": [
    {
      "path": [
        4,
        2,
        3,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Sáng"
        ],
        3
      ]
    }
  ],
  "count": 1,
  "tests": {
    "back": 2,
    "Sáng": 2,
    "Báo": "Hết điện",
    "list": "1,1,0",
    "Đến": 0,
    "brightness": 25,
    "bookBrightness": 25,
    "fifthBrightness": -35
  },
  "hint": "Đổi giới hạn:Cho phép chỉ bật một phòng một lúc.",
  "positions": [
    [
      -145,
      -5
    ],
    [
      0,
      -95
    ],
    [
      205,
      -95
    ],
    [
      0,
      20
    ],
    [
      145,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    28,
    50,
    65,
    65
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba phòng A/B/C, bấm từng đèn bật/tắt, chỉ tối đa 2 đèn sáng. Cú đi từ trái qua giữa rồi tới phải; bấm Cú để sang phòng kế nếu đèn phòng đó sáng. Cửa trăng mở khi Cú đã đến đủ 3 phòng. Muốn bật đèn thứ ba phải tắt một đèn trước.",
    "call": "Gia đình đi ra theo dải sáng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "back": 2,
          "Sáng": 2,
          "Báo": "Hết điện",
          "list": "1,1,0",
          "Đến": 0,
          "brightness": 25,
          "bookBrightness": 25,
          "fifthBrightness": -35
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
          "back": 2,
          "Phòng": 0,
          "Báo": "Phòng tối",
          "Đến": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "actor": 4
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "back": 2,
          "Sáng": 2,
          "Phòng": 3,
          "Đến": 1,
          "list": "0,1,1",
          "other": 145,
          "brightness": -35,
          "bookBrightness": 25,
          "fifthBrightness": 25,
          "thirdWear": 2,
          "say": "Ra an toàn"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      4,
      150,
      114
    ]
  },
  "printCompact": true
});
