makeLesson("S396", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Mùa",
        1
      ],
      [
        "set",
        "Đã trồng",
        0
      ],
      [
        "set",
        "Nở",
        0
      ],
      [
        "set",
        "Kỷ lục",
        0
      ],
      [
        "set",
        "Giống",
        ""
      ],
      [
        "set",
        "Báo",
        "Trồng"
      ],
      [
        "wipe",
        "Hạt"
      ],
      [
        "wipe",
        "Hạn"
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        -120,
        10
      ],
      [
        "wear",
        "Một"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        0,
        10
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        120,
        10
      ],
      [
        "wear",
        "Ba"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đã trồng"
          ],
          0
        ],
        [
          [
            "set",
            "i",
            [
              "+",
              2,
              [
                "round",
                [
                  "/",
                  [
                    "pos"
                  ],
                  120
                ]
              ]
            ]
          ],
          [
            "set",
            "Giống",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Tên"
            ]
          ],
          [
            "set",
            "Ngày",
            [
              "+",
              [
                "var",
                "Mùa"
              ],
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Kỳ"
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Giống"
            ],
            "Hạt"
          ],
          [
            "push",
            [
              "var",
              "Ngày"
            ],
            "Hạn"
          ],
          [
            "set",
            "Đã trồng",
            1
          ],
          [
            "set",
            "Báo",
            [
              "join",
              [
                "var",
                "Giống"
              ],
              [
                "join",
                " nở mùa ",
                [
                  "var",
                  "Ngày"
                ]
              ]
            ]
          ]
        ],
        [
          [
            "set",
            "Báo",
            "Mùa này đã trồng"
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
        "add",
        "Mùa",
        1
      ],
      [
        "set",
        "Đã trồng",
        0
      ],
      [
        "set",
        "Nở",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "i",
        [
          "length",
          "Hạt"
        ]
      ],
      [
        "repeat",
        [
          "length",
          "Hạt"
        ],
        [
          [
            "if",
            [
              "=",
              [
                "item",
                [
                  "var",
                  "i"
                ],
                "Hạn"
              ],
              [
                "var",
                "Mùa"
              ]
            ],
            [
              [
                "add",
                "Nở",
                1
              ],
              [
                "push",
                [
                  "item",
                  [
                    "var",
                    "i"
                  ],
                  "Hạt"
                ],
                "Dãy"
              ],
              [
                "del",
                [
                  "var",
                  "i"
                ],
                "Hạt"
              ],
              [
                "del",
                [
                  "var",
                  "i"
                ],
                "Hạn"
              ]
            ]
          ],
          [
            "add",
            "i",
            -1
          ]
        ]
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Nở"
          ],
          [
            "var",
            "Kỷ lục"
          ]
        ],
        [
          [
            "set",
            "Kỷ lục",
            [
              "var",
              "Nở"
            ]
          ]
        ]
      ],
      [
        "set",
        "Báo",
        [
          "join",
          "Nở: ",
          [
            "var",
            "Nở"
          ]
        ]
      ],
      [
        "send",
        "Hội"
      ]
    ],
    [
      1,
      [
        "receive",
        "Hội"
      ],
      [
        "say",
        [
          "join",
          "Mùa ",
          [
            "var",
            "Mùa"
          ]
        ]
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Nở"
          ],
          0
        ],
        [
          [
            "wear",
            "Hai"
          ]
        ],
        [
          [
            "wear",
            "Một"
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          "Còn hạt: ",
          [
            "length",
            "Hạt"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Hội"
      ],
      [
        "say",
        [
          "join",
          "Kỷ lục: ",
          [
            "var",
            "Kỷ lục"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Hội"
      ],
      [
        "either",
        [
          "contains",
          [
            "item",
            [
              "+",
              2,
              [
                "round",
                [
                  "/",
                  [
                    "pos"
                  ],
                  120
                ]
              ]
            ],
            "Tên"
          ],
          "Dãy"
        ],
        [
          [
            "effect",
            "brightness",
            35
          ]
        ],
        [
          [
            "effect",
            "brightness",
            0
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mùa",
    "Giống",
    "Đã trồng",
    "Nở",
    "Kỷ lục",
    "i",
    "Ngày",
    "Báo"
  ],
  "lists": {
    "Hạt": [],
    "Hạn": [],
    "Dãy": [],
    "Tên": [
      "A",
      "B",
      "C"
    ],
    "Kỳ": [
      1,
      2,
      3
    ]
  },
  "hiddenVars": [
    "i",
    "Ngày",
    "Giống"
  ],
  "bugs": [
    {
      "path": [
        2,
        2,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Ngày",
        [
          "+",
          [
            "var",
            "Mùa"
          ],
          1
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mùa": 4,
    "Nở": 3,
    "Kỷ lục": 3,
    "list": "A,B,C",
    "bloomedFlowers": "-120,0,120"
  },
  "hint": "Mùa thứ tư:Thêm giống D cần 4 mùa.",
  "positions": [
    [
      -160,
      -100
    ],
    [
      155,
      -100
    ],
    [
      0,
      -120
    ],
    [
      -120,
      10
    ],
    [
      0,
      105
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    28,
    80,
    60
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Ba giống A/B/C cần 1/2/3 mùa để nở. Bấm hoa tương ứng để trồng, mỗi mùa chỉ được một hạt. Bấm Thẻ số qua mùa sau: tính hạn = mùa trồng + số mùa cần, chỉ những hạt đến hạn mới nở, xóa hạt đã nở. Dãy ghi tên giống nở trong mùa, kỷ lục ghi số nở cùng một mùa. Mốc vàng báo lịch hạt còn chờ.",
    "call": "Hội cuối chấm số giống nở cùng ngày",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              120,
              10
            ],
            "name": "Hoa"
          },
          {
            "actor": 2
          },
          {
            "point": [
              0,
              10
            ],
            "name": "Hoa"
          },
          {
            "actor": 2
          },
          {
            "point": [
              -120,
              10
            ],
            "name": "Hoa"
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Mùa": 4,
          "Nở": 3,
          "Kỷ lục": 3,
          "list": "A,B,C",
          "bloomedFlowers": "-120,0,120"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -120,
              10
            ],
            "name": "Hoa"
          },
          {
            "point": [
              120,
              10
            ],
            "name": "Hoa"
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Mùa": 2,
          "Nở": 1,
          "Kỷ lục": 1,
          "list": "A",
          "bloomedFlowers": "-120"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              120,
              10
            ],
            "name": "Hoa"
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Mùa": 3,
          "Nở": 0,
          "Kỷ lục": 0,
          "list": ""
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -120,
              10
            ],
            "name": "Hoa"
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Mùa": 3,
          "Nở": 0,
          "Kỷ lục": 1,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      320,
      8,
      145,
      125
    ]
  },
  "printCompact": true,
  "varPositions": {
    "Mùa": [
      6,
      6
    ],
    "Đã trồng": [
      140,
      6
    ],
    "Nở": [
      6,
      34
    ],
    "Kỷ lục": [
      140,
      34
    ],
    "Báo": [
      6,
      62
    ]
  }
});
